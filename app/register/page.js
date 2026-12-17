"use client";

import React from "react";
import { toast } from "react-toastify";
import { useState,useEffect } from "react";
import { useRouter } from "next/navigation";

import {
  Typography,
  Box,
  TextField,
  InputAdornment,
  IconButton,
  FormControlLabel,
  Checkbox,
  Button,
  Divider,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import { 
  Google, 
  Facebook, 
  Apple, 
  Visibility,
  VisibilityOff, 
} from "@mui/icons-material";

import { motion } from "framer-motion";
import Link from "next/link";

// Tes composants personnalisés
import {
  AuthContainer,
  ImageSection,
  Overlay,
  ImageContent,
  FormSection,
  FormContainer,
  SocialButtonsContainer,
  GoogleButton,
  FacebookButton,
  AppleButton,
  AuthFooter,
} from "./registerStyles";



const RegisterPage = () => {
 
   
  const [formData, setFormData] = useState({
     name:"",
     email:"",
     password:"",
     confirmPassword:"",
     acceptTerms: false,
  })

  const [error, setError] = useState("")
  const router = useRouter();

  const handleChange = (e) => {
     const {name, value, checked} = e.target;
     setFormData((prev) => ({
      ...prev,
      [name]: name === "acceptTerms" ? checked : value,
     }))

    //console.log("formData", formData)
  }

  useEffect(() => {
  console.log("formData updated:", formData);
}, [formData]);
  

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
   
   const handleSubmit = async (e) => {
      e.preventDefault();

      // Required fields validation
      if (
        !formData.name?.trim() ||
        !formData.email?.trim() ||
        !formData.password ||
        !formData.confirmPassword
      ) {
        toast.error("All fields are required.");
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(formData.email.trim())) {
        toast.error("Please enter a valid email address.");
        return;
      }

      // Password validation
      if (formData.password.length < 8) {
        toast.error("Password must contain at least 8 characters.");
        return;
      }

      // Confirm password
      if (formData.password !== formData.confirmPassword) {
        toast.error("Passwords do not match.");
        return;
      }

      // Terms and conditions
      if (!formData.acceptTerms) {
        toast.error("You must accept the Terms and Conditions.");
        return;
      }

      setIsSubmitting(true);

      try {
        const response = await fetch(`${process.env.API}/register`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (response.ok) {
          toast.success(data?.msg || "Registration successful!");

          router.push("/login");
        } else {
          toast.error(data?.err || data?.msg || "Registration failed.");
        }

      } catch (error) {
        console.error("Registration error:", error);

        toast.error("Something went wrong. Please try again later.");
      } finally {
        setIsSubmitting(false);
      }
    };


  
  
    const handleTogglePassword = () => {
       setShowPassword(!showPassword);
   }
    const handleToggleConfirmPassword = () => {
       setShowConfirmPassword(!showConfirmPassword);
    }
  
  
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
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 700 }}>
            Join Us Today
          </Typography>
          <Typography variant="h6">
            Create your account and start your journey with us.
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
              Create Account
            </Typography>
          </motion.div>

          <Box mt={4}>
            <form
            
             onSubmit={handleSubmit}
             noValidate
            >
              {/* Name Field */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <TextField
                  fullWidth
                  label="Full Name"
                  variant="outlined"
                  margin="normal"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon color="action" />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </motion.div>

              {/* Email Field */}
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
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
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

              {/* Password Field */}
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
                  name="password"
                  type={showPassword ? "text":"password"}
                  value={formData.password}
                  onChange={handleChange}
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

              {/* Confirm Password Field */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <TextField
                  fullWidth
                  label="Confirm Password"
                  variant="outlined"
                  margin="normal"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={handleChange}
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
                            onClick={handleToggleConfirmPassword}
                            edge="end"
                          >
                            {showConfirmPassword ? (
                              <VisibilityOff />
                            ) : (
                              <Visibility />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </motion.div>

              {/* Terms Checkbox */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0 }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      name="acceptTerms"
                       checked={formData.acceptTerms}
                       onChange={handleChange}
                      color="primary"
                      required
                    />
                  }
                  label={
                    <Typography variant="body2">
                      I agree to the{" "}
                      <Link href="/terms" color="primary">
                        Terms and Conditions
                      </Link>
                    </Typography>
                  }
                  sx={{ mt: 1 }}
                />
              </motion.div>

               {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Typography color="error" align="center" mt={2}>
                    {error}
                  </Typography>
                </motion.div>
              )} 

              {/* Submit Button */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.1 }}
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
                      backgroundColor: "darkred",
                    },
                  }}
                >
                {isSubmitting ? "Creating Account..." : "Create Account"} 
               
               
               
                </Button>
              </motion.div>
            </form>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <Divider sx={{ my: 3 }}>
                <Typography variant="body2" color="textSecondary">
                  OR SIGN UP WITH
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
              transition={{ delay: 1.3 }}
            >
              <Typography variant="body2">
                Already have an account?{" "}
                <Link href="/login" 
                
                
                color="primary">
                  Sign in
                </Link>
              </Typography>
            </AuthFooter>
          </Box>
        </FormContainer>
      </FormSection>
    </AuthContainer>
  );
};

export default RegisterPage;