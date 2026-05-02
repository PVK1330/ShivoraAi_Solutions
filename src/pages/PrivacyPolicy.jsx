import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  return (
    <div className="pt-32 pb-24 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-[40px] p-8 md:p-16 border-brand-500/10"
        >
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-8">
            Privacy <span className="grad-text">Policy</span>
          </h1>
          
          <div className="space-y-8 text-gray-400 leading-relaxed">
            <section>
              <h2 className="text-white font-bold text-xl mb-4">1. Introduction</h2>
              <p>
                Welcome to ShivoraAi Solutions. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us at support@shivoraaisolutions.com.
              </p>
            </section>

            <section>
              <h2 className="text-white font-bold text-xl mb-4">2. Information We Collect</h2>
              <p>
                We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our products and services, when you participate in activities on the website or otherwise when you contact us.
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Name and Contact Data (Name, email address, phone number).</li>
                <li>Credentials (Passwords and similar security information).</li>
                <li>Payment Data (Information necessary to process your payment).</li>
              </ul>
            </section>

            <section>
              <h2 className="text-white font-bold text-xl mb-4">3. How We Use Your Information</h2>
              <p>
                We use personal information collected via our website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
              </p>
            </section>

            <section>
              <h2 className="text-white font-bold text-xl mb-4">4. Sharing Your Information</h2>
              <p>
                We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations.
              </p>
            </section>

            <section>
              <h2 className="text-white font-bold text-xl mb-4">5. Contact Us</h2>
              <p>
                If you have questions or comments about this policy, you may email us at support@shivoraaisolutions.com or by post to:
              </p>
              <p className="mt-4 text-white">
                ShivoraAi Solutions<br />
                Nashik, Maharashtra<br />
                India
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
