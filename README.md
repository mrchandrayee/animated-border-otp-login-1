# Animated Border OTP Login

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/animated-border-otp-login-1/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Runnable reconstruction of the uploaded 14.47-second video.

## What the video shows

- Dark navy background and glowing blue heading: **Animated Border OTP Login**.
- Centered OTP card surrounded by an irregular, animated gradient border.
- Gradient colors transition through blue, violet, magenta and pink.
- Card heading: **OTP Verification**.
- Instruction: **Enter the 6-digit verification code**.
- Six dark rounded OTP input boxes.
- Blue-to-purple **Verify OTP** button.
- Footer prompt: **Didn't receive code? Resend**.
- The recording shows typing into and clearing the six OTP boxes while the gradient border continues morphing.

## HTML structure transcribed from the video

```html
<div class="border">
  <div class="card">
    <h2>OTP Verification</h2>
    <p>Enter the 6-digit verification code</p>

    <div class="otp">
      <input maxlength="1">
      <input maxlength="1">
      <input maxlength="1">
      <input maxlength="1">
      <input maxlength="1">
      <input maxlength="1">
    </div>

    <button>Verify OTP</button>

    <div class="resend">
      Didn't receive code?
      <a href="#">Resend</a>
    </div>
  </div>
</div>
```

## CSS animation approach

The irregular border is recreated with a gradient background, animated border-radius morphing, and a blurred glow:

```css
.border {
  background: conic-gradient(
    from 0deg,
    #176dff, #8d29ed, #f00086, #e91b82, #a12bf0, #2476ff
  );
  animation: borderMorph 7s ease-in-out infinite alternate;
}

@keyframes borderMorph {
  0%   { border-radius: 42% 58% 56% 44% / 48% 43% 57% 52%; }
  50%  { border-radius: 56% 44% 43% 57% / 39% 57% 43% 61%; }
  100% { border-radius: 60% 40% 48% 52% / 43% 58% 42% 57%; }
}
```

## Features implemented

- Six separate numeric OTP inputs.
- Automatic focus advance.
- Backspace and arrow-key navigation.
- Paste a complete six-digit code.
- Animated irregular gradient border with glow.
- Blue/purple gradient verify button.
- Verification loading state.
- Success and invalid-code feedback.
- Resend/reset interaction.
- Responsive mobile layout.
- Reduced-motion accessibility support.
- No external libraries or build step.

## Demo OTP

Use **123456** to see successful verification. Other six-digit values show an invalid-code message.

This is a front-end demo only. It does not send an OTP or verify a real account. Production use requires a secure backend OTP service.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure

```text
animated-border-otp-login/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

The visible HTML structure, six OTP inputs, button and resend prompt are transcribed from the recording. The complete CSS/JavaScript source is not fully readable in the small code panel; the animated gradient border, styling and functional OTP behavior are reconstructed to match the preview.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
