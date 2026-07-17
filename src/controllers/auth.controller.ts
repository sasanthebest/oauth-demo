import { Request, Response } from "express";

export function googleLogin(req: Request, res: Response) {
  const url =
    "https://accounts.google.com/o/oauth2/v2/auth?" +
    new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID!,

      redirect_uri: process.env.GOOGLE_CALLBACK_URL!,

      response_type: "code",

      scope: "openid email profile",

      access_type: "offline",
    }).toString();

  res.redirect(url);
}

import axios from "axios";
import { access_token } from "../auth.store.js";

export async function googleCallback(req: Request, res: Response) {
  const code = req.query.code as string;
  //   const code =
  //     "4/0AXEQxIA_AFQg8i_SH15OdmwHDgZeg2r17PoHK_VxcGkaQ2y4NUXBaIWp30Ed3zyaCqO51Q";

  try {
    const response = await axios.post(
      "https://oauth2.googleapis.com/token",

      new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID!,

        client_secret: process.env.GOOGLE_CLIENT_SECRET!,

        code,

        grant_type: "authorization_code",

        redirect_uri: process.env.GOOGLE_CALLBACK_URL!,
      }),

      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      },
    );

    console.log(response.data);

    res.json(response.data);
  } catch (error: any) {
    console.log(error.response?.data);

    res.status(500).json({
      error: "Token exchange failed",
    });
  }
}

export async function googleProfile(req: Request, res: Response) {
  const response = await axios.get(
    "https://www.googleapis.com/oauth2/v3/userinfo",
    {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
    },
  );

  res.json(response.data);
}
