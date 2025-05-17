# Testing the ThreeBackground Component

This directory contains test files for the ThreeBackground component.

## Manual Testing

The `ThreeBackground.test.js` file contains a guide for manually testing the ThreeBackground component in the application. These tests cover:

1. Verifying the default background color
2. Testing custom background color
3. Verifying mouse interaction
4. Testing performance on different devices
5. Verifying unmounting behavior

## Automated Testing with MCP Server

The `ThreeBackgroundAutomation.js` file provides an example of how to test the ThreeBackground component using browser automation with Playwright through the MCP Server.

## Testing Custom Background Color

The `CustomHeroSection.tsx` file is a modified version of the HeroSection component that uses a custom background color (`#202030`) for the ThreeBackground component. This can be used to demonstrate and test the color property of the ThreeBackground.

## How to Test with MCP Server

1. Start the application:
   ```
   npm run dev
   ```

2. Use the MCP Server to run browser automation commands as described in the `ThreeBackgroundAutomation.js` file:

   ```javascript
   // Example of testing sequence:
   
   // 1. Navigate to the homepage
   mcp_Playwright_browser_navigate({ url: 'http://localhost:5174/' })
   
   // 2. Take a screenshot
   mcp_Playwright_browser_take_screenshot({ raw: true })
   
   // 3. Move mouse to test interaction
   // Move mouse to different positions to test particle interaction
   
   // 4. Navigate to different pages and back to test unmounting/remounting
   // Find and click navigation links
   ```

3. Analyze the results:
   - Check if the ThreeBackground renders correctly with the default color
   - Verify that particles respond to mouse movements
   - Confirm that the component unmounts and remounts properly during navigation

## Visual Testing

Since ThreeBackground is a visual component using WebGL, most of the testing relies on visual inspection rather than programmatic assertions. Screenshots can be used to compare visual states across different test runs or before/after code changes. 