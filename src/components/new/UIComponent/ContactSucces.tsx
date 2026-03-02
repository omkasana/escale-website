"use client";

import { CheckCircle, Clock } from "lucide-react";

const ContactSuccess = ({ message }: { message: string }) => {
  return (
    <div className="text-center p-12">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-10 h-10 text-green-600" />
      </div>

      <h3 className="text-2xl font-semibold mb-4 !text-white">
        Thank You!
      </h3>

      <p className="text-white/60 mb-6">{message}</p>

      <div className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-xl font-semibold">
        <Clock className="w-5 h-5 mr-2" />
        Response within 24–48 hours
      </div>
    </div>
  );
};

export default ContactSuccess;