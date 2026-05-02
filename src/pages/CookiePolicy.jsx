import React from 'react';
import { motion } from 'framer-motion';

const CookiePolicy = () => {
  return (
    <div className="pt-32 pb-24 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-[40px] p-8 md:p-16 border-brand-500/10"
        >
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-8">
            Cookie <span className="grad-text">Policy</span>
          </h1>
          
          <div className="space-y-8 text-gray-400 leading-relaxed">
            <section>
              <h2 className="text-white font-bold text-xl mb-4">1. What Are Cookies?</h2>
              <p>
                Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.
              </p>
            </section>

            <section>
              <h2 className="text-white font-bold text-xl mb-4">2. Why Do We Use Cookies?</h2>
              <p>
                We use first-party and third-party cookies for several reasons. Some cookies are required for technical reasons in order for our website to operate, and we refer to these as "essential" or "strictly necessary" cookies. Other cookies also enable us to track and target the interests of our users to enhance the experience on our Online Channels.
              </p>
            </section>

            <section>
              <h2 className="text-white font-bold text-xl mb-4">3. Types of Cookies We Use</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Essential cookies:</strong> Necessary for the website to function.</li>
                <li><strong>Performance cookies:</strong> Help us understand how visitors interact with the site.</li>
                <li><strong>Functional cookies:</strong> Remember choices you make to improve your experience.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-white font-bold text-xl mb-4">4. How Can I Control Cookies?</h2>
              <p>
                You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls to accept or refuse cookies. If you choose to refuse cookies, you may still use our website though your access to some functionality and areas of our website may be restricted.
              </p>
            </section>

            <section>
              <h2 className="text-white font-bold text-xl mb-4">5. Updates to This Policy</h2>
              <p>
                We may update this Cookie Policy from time to time in order to reflect, for example, changes to the cookies we use or for other operational, legal or regulatory reasons.
              </p>
            </section>

            <section>
              <h2 className="text-white font-bold text-xl mb-4">6. Contact Us</h2>
              <p>
                If you have any questions about our use of cookies or other technologies, please email us at support@shivoraaisolutions.com
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CookiePolicy;
