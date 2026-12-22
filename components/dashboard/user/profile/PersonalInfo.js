
"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useImageUpload } from "@/hooks/useImageUpload";
//import { ImageUploader } from "@/components/imageupload/ImageUploader";

import {
  TextField,
  Button,
  Alert,
  CircularProgress,
  InputAdornment,
} from "@mui/material";
import { ProfileHeroSection } from "./ProfileHeroSection";
import { Email, Person } from "@mui/icons-material";

import { AuthContainer, FormSection, FormContainer } from "./loginStyles";



const ProfilePage = () => {
  
  const { data: session, update } = useSession();
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    image: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  const {
    imagePreview,
    uploadError,
    isUploading,
    fileInputRef,
    triggerFileInput,
    onImageChange,
    uploadImage,
    setImagePreview,
  } = useImageUpload(session?.user?.image || "");

  useEffect(() => {
    if (session?.user) {
      setFormData({
        name: session.user.name || "",
        email: session.user.email || "",
        image: session.user.image || "",
      });
    // setImagePreview(session.user.image || "");
    }
  }, [session]);
  
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

   const handleSubmit = () => {

   };
  
  
  return (
    <AuthContainer>
     

      <FormSection>
        <FormContainer>
         

          {/* Name Field */}
          <TextField
            fullWidth
            label="Full Name"
            name="name"
            variant="outlined"
            margin="normal"
            value={formData.name}
            onChange={handleChange}
            required
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Person color="action" />
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Email Field */}
          <TextField
            fullWidth
            label="Email Address"
            name="email"
            variant="outlined"
            margin="normal"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Person color="action" />
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            type="submit"
       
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
         
              Update Profile
           
          </Button>

          {/* Error/Success Messages */}
       
            <Alert severity="error" sx={{ mb: 2 }}>
              submitError
            </Alert>
   


       
            <Alert severity="success" sx={{ mb: 2 }}>
              submitSuccess
            </Alert>
         



        </FormContainer>
      </FormSection>
    </AuthContainer>
  );
};

export default ProfilePage