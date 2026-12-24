import asyncio
from html import escape
from typing import List

import resend

from app.core.config import settings

resend.api_key = settings.RESEND_API_KEY

FROM_EMAIL = "Easy Judge <noreply@easyjudge.online>"
SUPPORT_EMAIL = "support.easyjudge@gmail.com"


def _layout(content: str) -> str:
    return f"""<html><body style="margin:0;padding:24px;background:#f7f7f7;font-family:Arial,sans-serif;color:#111;">
    <div style="max-width:480px;margin:0 auto;padding:32px;background:#fff;border:1px solid #e5e5e5;border-radius:8px;">
    <h3 style="margin-top:0;">Easy Judge</h3>
    {content}
    <p style="margin-bottom:0;font-size:12px;color:#777;">Need help? Just reply to this email.</p>
    </div></body></html>"""


async def _send(emails: List[str], subject: str, content: str):
    # The Resend call is blocking, so run it in a thread
    await asyncio.to_thread(resend.Emails.send, {
        "from": FROM_EMAIL,
        "to": emails,
        "reply_to": SUPPORT_EMAIL,
        "subject": subject,
        "html": _layout(content),
    })
    return {"status": "ok", "message": "email sent successfully"}


async def send_otp_email(emails: List[str], otp: str):
    content = f"""<p>Your one-time password is:</p>
    <p style="font-size:28px;font-weight:bold;letter-spacing:6px;">{escape(otp)}</p>
    <p>It expires in 5 minutes. If you didn't request it, ignore this email.</p>"""
    return await _send(emails, "Your Easy Judge OTP", content)


async def send_welcome_email(emails: List[str], username: str):
    content = f"""<p>Hi {escape(username)},</p>
    <p>Welcome to <strong>Easy Judge</strong>! Your account is ready.</p>
    <p>Pick a problem, submit your solution and see the verdict.</p>
    <p>Happy coding!<br>The Easy Judge Team</p>"""
    return await _send(emails, "Welcome to Easy Judge", content)


async def send_forget_password_mail(emails: List[str], token: str):
    link = f"{settings.FRONTEND_API}/reset-password?token={token}"
    content = f"""<p>We received a request to reset your password.</p>
    <p><a href="{link}" style="display:inline-block;padding:10px 20px;background:#dc2626;color:#fff;text-decoration:none;border-radius:6px;">Reset password</a></p>
    <p>This link expires in 30 minutes. If you didn't request it, ignore this email.</p>"""
    return await _send(emails, "Reset your Easy Judge password", content)