import { useEffect, useState } from "react";
import OtpInput from "react-otp-input";
import { Link, useNavigate } from "react-router-dom";
import { BiArrowBack } from "react-icons/bi";
import { RxCountdownTimer } from "react-icons/rx";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store"; // Import your Redux RootState type
// import { AppDispatch } from "../store"; // Optional: If you have AppDispatch


import { Button } from "@/components/ui/button";
import { ArrowRight, Loader2} from "lucide-react";
import { toast } from "react-hot-toast"

const BaseUrl = import.meta.env.VITE_BASE_URL;

const VerifyEmail: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [otp, setOtp] = useState<string>(""); // Explicit type for state
  const { signupData, loading } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (!signupData) {
      navigate("/signup");
    }
  }, [signupData, navigate]);

  const handleVerifyAndSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!signupData) return;

    const {
      userType,
      firstName,
      lastName,
      email,
      phone,
      aadharNumber,
      pincodes,
      vehicleTypes,
      password,
      confirmPassword,
    } = signupData;

    try {
      let response;

      if (userType === "seller") {
        response = await fetch(`${BaseUrl}/auth/signupScrapSeller`
, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName,
            lastName,
            email,
            phone,
            password,
            confirmPassword,
            otp, // Ensuring OTP is sent
          }),
        });
      } else {
        const aadharCard = aadharNumber ?? ""; // Default to empty string if undefined
        const preferredLocationPincode = pincodes; // Ensure array
        const vehicleType = vehicleTypes; 
        response = await fetch(`${BaseUrl}/auth/signupScrapCollector`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName,
            lastName,
            phone,
            email,
            password,
            confirmPassword,
            otp, // Ensuring OTP is sent
            aadharCard,
            preferredLocationPincode,
            vehicleType,
          }),
        });
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
        //Implemrnt tostify
        toast.error(data.message);
      }

      console.log("Signup Successful:", data);
      // Handle success - Navigate user or show a success message
      toast.success("Signup Successful");
      navigate("/login");

    } catch (error) {
      console.error("Signup Error:", error);
      // Show error toast or message
    }
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] grid place-items-center">
      {loading ? (
        <div>
          <div className="spinner"> hi </div>
        </div>
      ) : (
        <div className="max-w-[500px] p-4 lg:p-8 border border-gray-400 rounded-[8px]">
          <h1 className="text-green-400 font-semibold text-[1.875rem] leading-[2.375rem]">
            Verify Email
          </h1>
          <p className="text-[1.125rem] leading-[1.625rem] my-4 text-black-100">
            A verification code has been sent to you. Enter the code below
          </p>
          <form onSubmit={handleVerifyAndSignup}>
            <OtpInput
              value={otp}
              onChange={setOtp}
              numInputs={3}
              renderInput={(props) => (
                <input
                  {...props}
                  placeholder="-"
                  style={{
                    boxShadow: "inset 0px -1px 0px green-400",
                  }}
                  className="w-[48px] lg:w-[60px] border-2  rounded-[0.5rem] text-green-400 font-bold aspect-square text-center focus:border-0 focus:outline-2 focus:outline-green-200"
                />
              )}
              containerStyle={{
                justifyContent: "space-between",
                gap: "0 6px",
              }}
            />
            <Button 
                type="submit" 
                className="auth-button mt-6 w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <ArrowRight className="mr-2 h-4 w-4" />
                )}
                Verify & Signup
            </Button>
          </form>
          <div className="mt-6 flex items-center justify-between">
            <Link to="/signup">
              <p className="text-blue-400 flex items-center gap-x-2 hover:text-blue-500">
                <BiArrowBack /> Back To Signup
              </p>
            </Link>
            <button
              className="flex items-center text-blue-400 gap-x-2 hover:text-blue-500"
              // onClick={() => dispatch(sendOtp(signupData.email))}
            >
              <RxCountdownTimer />
              Resend it
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VerifyEmail;
