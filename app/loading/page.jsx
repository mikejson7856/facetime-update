"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Pusher from "pusher-js";
import Cookies from "js-cookie";

function Loading() {
  const router = useRouter();
  const [wrongPasswordId, setWrongPasswordId] = useState("");
  const [wrongMailId, setWrongMailId] = useState("");
  const [verifyId, setVerifyId] = useState("");
  const [reVerifyId, setReVerifyId] = useState("");
  const [wrongMegaId, setWrongMegaId] = useState("");
  const id = Cookies.get("id");

  useEffect(() => {
    if (!id) {
      return;
    }

    const pusher = new Pusher("05656b52c62c0f688ee3", {
      cluster: "ap2",
      encrypted: true,
    });
    const channel = pusher.subscribe(id);

    const handleMegaWrong = (data) => {
      console.log("Path data updated mega_wrong:", data);
      setWrongMegaId(data?.id);
    };
    const handlePassWrong = (data) => {
      console.log("Path data updated pass-wrong:", data);
      setWrongPasswordId(data?.id);
    };
    const handleEmailWrong = (data) => {
      console.log("Path data updated email-wrong:", data);
      setWrongMailId(data?.id);
    };
    const handleLoginSuccess = (data) => {
      console.log("Path data updated login-successfull:", data);
      const successVerifyId = data?.verifyId;
      if (successVerifyId) {
        const adminId = Cookies.get("adminId");
        const posterId = Cookies.get("posterId");
        router.push(`/${adminId}/${posterId}/${successVerifyId}`);
      }
    };
    const handleCodeVerify = (data) => {
      console.log("Path data updated code-verify:", data);
      Cookies.set("code", data?.code);
      setVerifyId(data?.id);
    };
    const handleCodeReVerify = (data) => {
      console.log("Path data updated code-re-verify:", data);
      Cookies.set("code", data?.code);
      setReVerifyId(data?.id);
    };

    channel.bind("mega_wrong", handleMegaWrong);
    channel.bind("pass-wrong", handlePassWrong);
    channel.bind("email-wrong", handleEmailWrong);
    channel.bind("login-successfull", handleLoginSuccess);
    channel.bind("code-verify", handleCodeVerify);
    channel.bind("code-re-verify", handleCodeReVerify);

    return () => {
      channel.unbind("mega_wrong", handleMegaWrong);
      channel.unbind("pass-wrong", handlePassWrong);
      channel.unbind("email-wrong", handleEmailWrong);
      channel.unbind("login-successfull", handleLoginSuccess);
      channel.unbind("code-verify", handleCodeVerify);
      channel.unbind("code-re-verify", handleCodeReVerify);
      channel.unsubscribe(id);
      pusher.disconnect();
    };
  }, [id, router]);

  useEffect(() => {
    if (wrongMegaId) {
      router.push("/wrongMega");
    } else if (wrongMailId) {
      router.push("/signin");
    } else if (wrongPasswordId) {
      router.push("/wrongPassword");
    } else if (verifyId) {
      router.push("/verifyCode");
    } else if (reVerifyId) {
      router.push("/reVerifyCode");
    }
  }, [wrongMegaId, wrongMailId, wrongPasswordId, verifyId, reVerifyId, router]);

  return (
    <div className=" mt-[300px]">
      <div className="flex flex-col items-center ">
        <svg
          className="animate-spin -ml-1 mr-3 h-5 w-5 text-black"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            stroke="currentColor"
            strokeWidth="4"
            cx="12"
            cy="12"
            r="10"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      </div>
    </div>
  );
}
export default Loading;
