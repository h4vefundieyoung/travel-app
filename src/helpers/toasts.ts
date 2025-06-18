import { toast } from "react-toastify";

const fireSucessToast = (message: string) => {
  toast(message, { type : "success", position: "bottom-left", hideProgressBar: true  })
};

const fireErrorToast = (message: string) => {
  toast(message, { type: "error", position: "bottom-left", hideProgressBar: true })
}

export { fireErrorToast, fireSucessToast }