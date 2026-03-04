# Frank Omullo - Senior Software Engineer Portfolio

A modern, responsive personal website for Frank Omullo, a senior software engineer specializing in fintech, full-stack development, and technical consulting.

## Features

- **Modern Design**: Clean, professional aesthetic with a focus on user experience
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Fast Performance**: Lightweight HTML/CSS/JS with no external dependencies
- **Accessible**: Semantic HTML and WCAG-compliant design
- **SEO Optimized**: Proper meta tags and structured markup
- **Easy to Deploy**: Static site ready for GitHub Pages

## Sections

- **Hero**: Eye-catching introduction with call-to-action
- **About**: Professional background and expertise summary
- **Expertise**: Four key areas of specialization with tech tags
- **Projects**: Featured project showcases with descriptions
- **Contact**: Contact form and social media links
- **Navigation**: Fixed header with smooth scrolling navigation

## Local Development

To preview the site locally:

```bash
# Using Python 3
python3 -m http.server 8000

# Or using Node.js (if http-server is installed)
npx http-server

# Then visit http://localhost:8000
```

## Customization

To customize the site for your own use:

1. **Update Content**: Edit `index.html` with your information
2. **Modify Colors**: Update CSS variables in `assets/css/style.css`
3. **Add Projects**: Add project cards in the Projects section
4. **Update Contact**: Modify the contact email and social links
5. **Change Images**: Replace or add images in the `images/` directory

### CSS Variables (Theme Customization)

Edit the `:root` variables in `assets/css/style.css`:

```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #64748b;
    --accent-color: #06b6d4;
    /* ... other variables ... */
}
```

## Deployment to GitHub Pages

This site is hosted on GitHub Pages. To deploy:

1. Push changes to the `master` branch
2. The site will automatically build and deploy
3. Access it at `https://yourusername.github.io`

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with custom properties
- **Vanilla JavaScript**: No frameworks, lightweight interactivity
- **Responsive Design**: Mobile-first approach

## License

MIT License - See LICENSE file for details
