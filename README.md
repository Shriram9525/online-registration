# Online Registration Form Application

This is a modern, premium web application built with HTML, CSS, JavaScript, and jQuery for online application/registration form. The form accepts user information and displays it with professional formatting/styling upon submission.

## Features

- Modern, premium design with professional background
- Responsive registration form with validation
- Client-side validation using JavaScript and jQuery
- Styled output of submitted data
- Mobile-friendly design
- Glassmorphism effects and smooth animations
- Professional typography and color scheme

## Files Included

- `index.html` - Main registration form
- `styles.css` - Premium styling for the form and results page
- `script.js` - JavaScript/jQuery validation and form handling

## Requirements for Deployment

- Static web hosting (No PHP required)
- Modern web browser

## Deployment Instructions

### Option 1: Deploy to Netlify (Free Tier)

1. Go to [Netlify](https://www.netlify.com/)
2. Sign up for a free account
3. Drag and drop your project folder to the deployment area
4. Netlify will automatically deploy your site
5. Access your website via the provided URL

### Option 2: Deploy to Vercel (Free Hosting)

1. Go to [Vercel](https://vercel.com/)
2. Sign up for a free account
3. Import your project from GitHub or upload files directly
4. Vercel will automatically deploy your site
5. Access your website via the provided URL

### Option 3: Deploy to GitHub Pages (Free Hosting)

1. Create a GitHub repository
2. Upload all files to the repository
3. Go to repository Settings > Pages
4. Select the branch to deploy from
5. Access your website via the provided GitHub Pages URL

## Local Testing

To test locally, you have several options:

### Option 1: Direct Browser Opening (Simplest)
- Simply double-click on `index.html` to open it in your browser

### Option 2: VS Code Live Server
- Install VS Code
- Install the "Live Server" extension
- Right-click on `index.html` and select "Open with Live Server"

### Option 3: Python Server
- Open terminal/command prompt in the project directory
- Run: `python -m http.server 8000`
- Open browser and go to `http://localhost:8000`

### Option 4: Node Server
- Open terminal/command prompt in the project directory
- Run: `npx http-server`
- Open browser and go to the provided URL

## Form Fields

The registration form collects the following information:
- First Name
- Last Name
- Email Address
- Phone Number
- Date of Birth
- Gender
- Address
- City
- ZIP Code

## Validation Rules

- First and last names must be at least 2 characters
- Valid email format required
- Phone number must be 10-15 digits
- Date of birth must indicate age of 13 or older
- Gender selection is required
- Address must be at least 10 characters
- City is required
- ZIP code must follow US format (12345 or 12345-6789)

## Customization

You can customize the form by modifying:
- `index.html` - To add/remove fields
- `styles.css` - To change appearance
- `script.js` - To modify validation rules

## Support

For issues or questions, please check that all files are uploaded correctly to your static hosting provider.