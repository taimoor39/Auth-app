const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
require('dotenv').config();

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.CALLBACK_URL
  },
  function(accessToken, refreshToken, profile, done) {
    // In a real app, you would save the user to your database here.
    // For this example, we just return the profile.
    return done(null, profile);
  }
));

passport.serializeUser(function(user, done) {
  // Minimize the data stored in the cookie
  const minimalUser = {
      displayName: user.displayName,
      emails: user.emails,
      photos: user.photos
  };
  done(null, minimalUser);
});

passport.deserializeUser(function(user, done) {
  done(null, user);
});

module.exports = passport;
