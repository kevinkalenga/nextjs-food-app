
"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { motion } from "framer-motion";

import {
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Divider,
  Checkbox,
  FormControlLabel,
  Box,
  duration,
} from "@mui/material";

import {
  Email as EmailIcon,
  Lock as LockIcon,
  Visibility,
  VisibilityOff,
  Google,
  Facebook,
  Apple,
} from "@mui/icons-material";

import {
  AuthContainer,
  ImageSection,
  Overlay,
  ImageContent,
  FormSection,
  FormContainer,
  SocialButtonsContainer,
  AuthFooter,
  GoogleButton,
  FacebookButton,
  AppleButton,
} from "./loginStyles";


const LoginPage = () => {
 
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [error, setError] = useState("");
  
  
   
   const handleSubmit = async (e) => {
      e.preventDefault();

      // Check required fields
      if (!email.trim() && !password.trim()) {
        toast.error("Email and password are required.");
        return;
      }

      if (!email.trim()) {
        toast.error("Email address is required.");
        return;
      }

      if (!password.trim()) {
        toast.error("Password is required.");
        return;
      }

      // Check email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        toast.error("Please enter a valid email address.");
        return;
      }

      setIsSubmitting(true);

      try {
        const result = await signIn("credentials", {
          redirect: false,
          email,
          password,
        });

        if (result?.error) {
          toast.error("Invalid email or password. Please try again.");
          return;
        }

        toast.success("Login successful! Welcome back.");
        router.push("/dashboard/user");

      } catch (error) {
        toast.error("Something went wrong. Please try again later.");
      } finally {
        setIsSubmitting(false);
      }
    };
  
  
  
  
  
  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };
  
  return (
    <AuthContainer>
      {/* Animated Image Section */}
     
    <ImageSection
            as={motion.div}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Overlay />

            <ImageContent
              as={motion.div}
              initial={{
                y: 50,
                opacity: 0,
              }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <Typography
                variant="h3"
                gutterBottom
                sx={{
                  fontWeight: 700,
                }}
              >
                Welcome Back
              </Typography>

              <Typography variant="h6">
                Discover amazing things and connect with people around he world
              </Typography>
            </ImageContent>
      </ImageSection>
      
      {/* Form Section */}
      <FormSection>
        <FormContainer
          as={motion.div}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Typography
              variant="h4"
              align="center"
              gutterBottom
              sx={{ fontWeight: 700 }}
            >
              Sign In
            </Typography>
          </motion.div>

          <Box mt={4}>
            <form onSubmit={handleSubmit} noValidate>
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <TextField
                  fullWidth
                  label="Email Address"
                  variant="outlined"
                  margin="normal"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  type="email"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon color="action" />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <TextField
                  fullWidth
                  label="Password"
                  variant="outlined"
                  margin="normal"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockIcon color="action" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={handleTogglePassword}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    mt: 2,
                    width: "100%",
                  }}
                >
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        color="primary"
                      />
                    }
                    label="Remember me"
                  />
                  <Typography
                    component="a"
                    href="/forgot-password"
                    variant="body2"
                    sx={{
                      color: "primary.main",
                      textDecoration: "none",
                      "&:hover": {
                        textDecoration: "underline",
                      },
                    }}
                  >
                    Forgot password?
                  </Typography>
                </Box>
              </motion.div>

              

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  size="large"
                  type="submit"
                  disabled={isSubmitting}
                  sx={{
                    mt: 3,
                    mb: 2,
                    py: 1.5,
                    color: "white",
                    backgroundColor: "red",
                    "&:hover": {
                      backgroundColor: "red",
                    },
                  }}
                >
                  {isSubmitting ? "Signing In..." : "Sign In"}
                </Button>
              </motion.div>
            </form>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              <Divider sx={{ my: 3 }}>
                <Typography variant="body2" color="textSecondary">
                  OR CONTINUE WITH
                </Typography>
              </Divider>

              <Box 
                 sx={{
                  display: "flex",
                  justifyContent: "center",
                  mt: 2,
                  width: "100%",
                }}
                
              >
                <SocialButtonsContainer>
                  <GoogleButton
                   onClick={() => signIn("google" , {callbackUrl:"/"}   )}
                    variant="contained"
                    startIcon={<Google />}
                    fullWidth
                  >
                    Google
                  </GoogleButton>

                  <FacebookButton
                    variant="contained"
                    startIcon={<Facebook />}
                    fullWidth
                  >
                    Facebook
                  </FacebookButton>

                  <AppleButton
                    variant="contained"
                    startIcon={<Apple />}
                    fullWidth
                  >
                    Apple
                  </AppleButton>
                </SocialButtonsContainer>
              </Box>
            </motion.div>

            <AuthFooter
              as={motion.div}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <Typography variant="body2">
                Don't have an account? <a href="/register">Create one now</a>
              </Typography>
            </AuthFooter>
          </Box>
        </FormContainer>
      </FormSection>
    </AuthContainer>
  );
};

export default LoginPage;