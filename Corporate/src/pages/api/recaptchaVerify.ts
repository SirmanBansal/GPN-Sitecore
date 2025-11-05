import type { NextApiRequest, NextApiResponse } from 'next';

interface RecaptchaResponseData {
  success: boolean;
  score: number;
  error?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<RecaptchaResponseData>
) {
  // Ensure the method is POST, enhancing security by rejecting unwanted request methods.
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, score: 0, error: 'Method not allowed' });
  }

  // Retrieve the secret key from environment variables for the ReCaptcha verification.
  const secretKey = process.env.RECAPTCHA_SECRET_KEY || '';

  if (!secretKey) {
    return res.status(500).json({
      success: false,
      score: 0,
      error: 'Server configuration error. Missing recaptcha secret key',
    });
  }
  const gRecaptchaToken = req.body['gReCaptchaToken'];
  if (!gRecaptchaToken) {
    return res.status(400).json({
      success: false,
      score: 0,
      error: 'Bad request: Missing gReCaptchaToken',
    });
  }

  // Define the form data for the POST request to the ReCaptcha API.
  const formData = `secret=${encodeURIComponent(secretKey)}&response=${encodeURIComponent(
    gRecaptchaToken
  )}`;

  try {
    // Make a POST request to the Google ReCaptcha verify API using fetch.
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData, // formData contains the necessary URL-encoded data
    });

    // Parse the response JSON.
    let data;
    try {
      data = await response.json(); // Try to parse the response JSON.
    } catch (jsonError) {
      return res.status(500).json({
        success: false,
        score: 0,
        error: 'Failed to parse response from ReCaptcha API',
      });
    }

    // Check if the response status not 200.
    if (response.status !== 200) {
      return res.status(response.status).json({
        success: false,
        score: 0,
        error: 'ReCaptcha verification failed: No data returned from the server.' + data.error,
      });
    } else {
      // Check the ReCaptcha response for success and a score above a certain threshold.
      if (data.success && data.score > 0.5) {
        // Return a success response if the verification passes.
        return res.status(response.status).json({
          success: true,
          score: data.score,
        });
      } else if (!data.success && data.score < 0.5) {
        return res.status(response.status).json({
          success: false,
          score: data.score,
          error: 'ReCaptcha verification failed with a low score error: ' + data.error,
        });
      } else {
        return res.status(response.status).json({
          success: false,
          score: data.score,
          error: 'ReCaptcha verification failed with no data and error: ' + data.error,
        });
      }
    }
  } catch (error) {
    // Handle any errors that occur during the API request.
    return res.status(500).json({
      success: false,
      score: 0,
      error: 'Internal server error or no response from ReCaptcha API' + error,
    });
  }
}
