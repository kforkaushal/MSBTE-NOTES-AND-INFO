(function () {
    if (document.getElementById('whatsappPopup') || document.getElementById('questionBankPopup') || document.getElementById('academiaAppPopup')) return;

    const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.elevenelevenstudios.academia';

    const popupHTML = `
    <!-- POPUP 0: Official Academia Android App Launch -->
    <div id="academiaAppPopup"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 hidden transition-opacity duration-300 opacity-0"
        style="z-index: 99999; position: fixed; inset: 0; background-color: rgba(0, 0, 0, 0.65); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); display: none; align-items: center; justify-content: center; padding: 1rem;">
        <div class="bg-white rounded-2xl shadow-2xl max-w-sm w-full mx-auto text-center transform transition-all scale-95 relative"
            style="background: #ffffff; border-radius: 1.25rem; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.3); max-width: 24rem; width: 100%; max-height: 92vh; overflow-y: auto; text-align: center; position: relative; border: 1px solid #e2e8f0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">

            <!-- Deep Royal Blue App Showcase Header -->
            <div style="background: linear-gradient(135deg, #0f172a 0%, #1d4ed8 58%, #4338ca 100%); padding: 1.35rem 1.25rem 1.15rem; position: relative; color: #ffffff; border-radius: 1.2rem 1.2rem 0 0;">
                <button id="closeAppPopupBtn" aria-label="Close popup"
                    style="position: absolute; top: 0.65rem; right: 0.7rem; background: rgba(255, 255, 255, 0.16); border: none; color: #ffffff; font-size: 1.35rem; line-height: 1; width: 2rem; height: 2rem; border-radius: 9999px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: background 0.2s;"
                    onmouseover="this.style.background='rgba(255,255,255,0.28)'"
                    onmouseout="this.style.background='rgba(255,255,255,0.16)'">
                    &times;
                </button>

                <div style="display: inline-flex; align-items: center; gap: 0.35rem; background: rgba(255, 255, 255, 0.16); border: 1px solid rgba(255, 255, 255, 0.28); color: #ffffff; font-weight: 700; font-size: 0.68rem; padding: 0.2rem 0.65rem; border-radius: 9999px; margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em;">
                    <span>📱</span> Official Android App • Free
                </div>

                <div style="display: flex; align-items: center; justify-content: center; gap: 0.85rem; text-align: left; max-width: 19.5rem; margin: 0 auto;">
                    <img src="/resourse/academia-app-icon.png" alt="Academia App Icon" width="60" height="60"
                        style="width: 3.75rem; height: 3.75rem; border-radius: 0.9rem; background: #ffffff; padding: 0.15rem; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25); flex-shrink: 0; object-fit: cover;" />
                    <div>
                        <h3 style="font-size: 1.25rem; font-weight: 800; color: #ffffff; margin: 0; line-height: 1.2; letter-spacing: -0.01em;">
                            Academia App
                        </h3>
                        <p style="font-size: 0.76rem; color: #dbeafe; font-weight: 600; margin: 0.15rem 0 0 0;">
                            Powered by MSBTE Notes &amp; Info
                        </p>
                    </div>
                </div>
            </div>

            <!-- White Card Body -->
            <div style="padding: 1.15rem 1.35rem 1.35rem;">
                <p style="color: #111827; font-weight: 800; font-size: 0.98rem; margin: 0 0 0.35rem 0; line-height: 1.35;">
                    Practice. Learn. Score higher.
                </p>
                <p style="color: #4b5563; font-size: 0.82rem; line-height: 1.48; margin: 0 0 0.85rem 0;">
                    Open curated MSBTE K-Scheme &amp; I-Scheme notes, 300+ subjects, PYQs, model answers, and mock tests in one tap.
                </p>

                <!-- Feature Pills -->
                <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 0.35rem; margin-bottom: 1rem;">
                    <span style="background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; font-size: 0.71rem; font-weight: 700; padding: 0.22rem 0.55rem; border-radius: 9999px;">📚 300+ Notes</span>
                    <span style="background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; font-size: 0.71rem; font-weight: 700; padding: 0.22rem 0.55rem; border-radius: 9999px;">📝 Mock Tests</span>
                    <span style="background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; font-size: 0.71rem; font-weight: 700; padding: 0.22rem 0.55rem; border-radius: 9999px;">📄 Exam Patterns</span>
                </div>

                <!-- Actions -->
                <div style="display: flex; flex-direction: column; gap: 0.55rem;">
                    <a href="${PLAY_STORE_URL}" target="_blank" rel="noopener noreferrer"
                        id="installAcademiaAppBtn"
                        style="display: flex; align-items: center; justify-content: center; gap: 0.55rem; width: 100%; background: #1d4ed8; background: linear-gradient(135deg, #2563eb 0%, #4338ca 100%); color: #ffffff; font-weight: 700; font-size: 0.92rem; padding: 0.8rem 1rem; border-radius: 0.75rem; text-decoration: none; box-shadow: 0 6px 16px rgba(37, 99, 235, 0.35); transition: all 0.2s;"
                        onmouseover="this.style.transform='translateY(-1px)'; this.style.boxShadow='0 8px 20px rgba(37, 99, 235, 0.45)'"
                        onmouseout="this.style.transform='none'; this.style.boxShadow='0 6px 16px rgba(37, 99, 235, 0.35)'">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" style="width: 1.05rem; height: 1.05rem; fill: #ffffff; flex-shrink: 0;" aria-hidden="true">
                            <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/>
                        </svg>
                        <span>Download on Google Play</span>
                    </a>

                    <button id="alreadyInstalledAppBtn"
                        style="width: 100%; background: #f8fafc; color: #4b5563; font-weight: 600; font-size: 0.82rem; padding: 0.62rem 1rem; border: 1px solid #e2e8f0; border-radius: 0.75rem; cursor: pointer; transition: all 0.2s;"
                        onmouseover="this.style.backgroundColor='#e2e8f0'; this.style.color='#111827'"
                        onmouseout="this.style.backgroundColor='#f8fafc'; this.style.color='#4b5563'">
                        Already installed / Maybe later
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- POPUP 1: Official MNI Community Channel -->
    <div id="whatsappPopup"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 hidden transition-opacity duration-300 opacity-0"
        style="z-index: 99999; position: fixed; inset: 0; background-color: rgba(0, 0, 0, 0.65); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); display: none; align-items: center; justify-content: center; padding: 1rem;">
        <div class="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full mx-auto text-center transform transition-all scale-95 relative"
            style="background: #ffffff; border-radius: 1.25rem; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); padding: 1.75rem 1.5rem; max-width: 24rem; width: 100%; text-align: center; position: relative; border: 1px solid #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
            
            <!-- Close 'x' button -->
            <button id="closePopupBtn" aria-label="Close popup"
                style="position: absolute; top: 0.75rem; right: 0.75rem; background: none; border: none; color: #9ca3af; font-size: 1.5rem; line-height: 1; cursor: pointer; padding: 0.25rem 0.5rem; border-radius: 9999px; transition: color 0.2s;"
                onmouseover="this.style.color='#1f2937'"
                onmouseout="this.style.color='#9ca3af'">
                &times;
            </button>

            <!-- WhatsApp Community Badge Icon -->
            <div style="display: flex; justify-content: center; margin-bottom: 0.85rem;">
                <div style="width: 3.5rem; height: 3.5rem; border-radius: 1rem; background: #dcfce7; color: #16a34a; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 14px rgba(22, 163, 74, 0.18);">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" style="width: 2rem; height: 2rem; fill: #16a34a;" aria-hidden="true">
                        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
                    </svg>
                </div>
            </div>

            <!-- Official Badge Pill -->
            <div style="display: inline-flex; align-items: center; gap: 0.35rem; background: #f0fdf4; border: 1px solid #bbf7d0; color: #15803d; font-weight: 700; font-size: 0.72rem; padding: 0.2rem 0.65rem; border-radius: 9999px; margin-bottom: 0.65rem; text-transform: uppercase; letter-spacing: 0.04em;">
                <span style="display: inline-block; width: 0.5rem; height: 0.5rem; border-radius: 9999px; background: #22c55e;"></span>
                Official MNI Community
            </div>

            <!-- Title / Question -->
            <h3 style="font-size: 1.15rem; font-weight: 800; color: #111827; margin: 0 0 0.45rem 0; line-height: 1.35;">
                Are you joined to our official MNI community to get daily updates?
            </h3>

            <!-- Subtitle / Value Proposition -->
            <p style="color: #4b5563; font-size: 0.85rem; line-height: 1.5; margin: 0 0 1.25rem 0;">
                Get real-time MSBTE exam timetables, verified model answers, syllabus circulars, and study notes directly on WhatsApp.
            </p>

            <!-- Actions -->
            <div style="display: flex; flex-direction: column; gap: 0.6rem;">
                <a href="https://whatsapp.com/channel/0029Vap8lWS3QxRxxdmaSR36" target="_blank" rel="noopener noreferrer"
                    id="followWhatsappBtn"
                    style="display: flex; align-items: center; justify-content: center; gap: 0.5rem; width: 100%; background: #22c55e; background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); color: #ffffff; font-weight: 700; font-size: 0.95rem; padding: 0.8rem 1rem; border-radius: 0.75rem; text-decoration: none; box-shadow: 0 4px 12px rgba(34, 197, 94, 0.32); transition: all 0.2s;"
                    onmouseover="this.style.transform='translateY(-1px)'; this.style.boxShadow='0 6px 16px rgba(34, 197, 94, 0.42)'"
                    onmouseout="this.style.transform='none'; this.style.boxShadow='0 4px 12px rgba(34, 197, 94, 0.32)'">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" style="width: 1.2rem; height: 1.2rem; fill: #ffffff;" aria-hidden="true">
                        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
                    </svg>
                    <span>Follow</span>
                </a>

                <button id="alreadyFollowedBtn"
                    style="width: 100%; background: #f8fafc; color: #4b5563; font-weight: 600; font-size: 0.85rem; padding: 0.65rem 1rem; border: 1px solid #e2e8f0; border-radius: 0.75rem; cursor: pointer; transition: all 0.2s;"
                    onmouseover="this.style.backgroundColor='#e2e8f0'; this.style.color='#111827'"
                    onmouseout="this.style.backgroundColor='#f8fafc'; this.style.color='#4b5563'">
                    I'm already followed
                </button>
            </div>
        </div>
    </div>

    <!-- POPUP 2: MSBTE Important Question Bank -->
    <div id="questionBankPopup"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 hidden transition-opacity duration-300 opacity-0"
        style="z-index: 99999; position: fixed; inset: 0; background-color: rgba(0, 0, 0, 0.65); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); display: none; align-items: center; justify-content: center; padding: 1rem;">
        <div class="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full mx-auto text-center transform transition-all scale-95 relative"
            style="background: #ffffff; border-radius: 1.25rem; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); padding: 1.75rem 1.5rem; max-width: 24rem; width: 100%; text-align: center; position: relative; border: 1px solid #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
            
            <!-- Close 'x' button -->
            <button id="closeQbPopupBtn" aria-label="Close popup"
                style="position: absolute; top: 0.75rem; right: 0.75rem; background: none; border: none; color: #9ca3af; font-size: 1.5rem; line-height: 1; cursor: pointer; padding: 0.25rem 0.5rem; border-radius: 9999px; transition: color 0.2s;"
                onmouseover="this.style.color='#1f2937'"
                onmouseout="this.style.color='#9ca3af'">
                &times;
            </button>

            <!-- Bullseye Target Badge Icon -->
            <div style="display: flex; justify-content: center; margin-bottom: 0.85rem;">
                <div style="width: 3.5rem; height: 3.5rem; border-radius: 1rem; background: #fee2e2; color: #dc2626; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 14px rgba(220, 38, 38, 0.18);">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 2rem; height: 2rem; stroke: #dc2626;" aria-hidden="true">
                        <circle cx="12" cy="12" r="10"></circle>
                        <circle cx="12" cy="12" r="6"></circle>
                        <circle cx="12" cy="12" r="2"></circle>
                    </svg>
                </div>
            </div>

            <!-- Limited Availability Pill -->
            <div style="display: inline-flex; align-items: center; gap: 0.35rem; background: #fffbeb; border: 1px solid #fde68a; color: #b45309; font-weight: 700; font-size: 0.72rem; padding: 0.2rem 0.65rem; border-radius: 9999px; margin-bottom: 0.65rem; text-transform: uppercase; letter-spacing: 0.04em;">
                <span>🔥</span> Limited Availability • MSBTE Exams
            </div>

            <!-- Title -->
            <h3 style="font-size: 1.15rem; font-weight: 800; color: #111827; margin: 0 0 0.35rem 0; line-height: 1.35;">
                🎯 MSBTE IMPORTANT QUESTION BANK
            </h3>

            <!-- Subtitle -->
            <p style="color: #2563eb; font-weight: 700; font-size: 0.85rem; margin: 0 0 0.6rem 0;">
                📚 Exam Preparation Made Easier!
            </p>

            <!-- Description -->
            <p style="color: #4b5563; font-size: 0.83rem; line-height: 1.5; margin: 0 0 0.85rem 0;">
                Get our <strong>Important Question Bank</strong> prepared to help you focus on the most important questions for your MSBTE exams.
            </p>

            <!-- Contact Box -->
            <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 0.75rem; padding: 0.65rem 0.75rem; margin-bottom: 1rem; text-align: center;">
                <p style="font-size: 0.72rem; font-weight: 800; color: #1e40af; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 0.2rem 0;">
                    💬 Available on WhatsApp
                </p>
                <p style="font-size: 0.85rem; color: #1f2937; margin: 0;">
                    WhatsApp DM us on <a href="https://wa.me/917083236221?text=Hello%2C%20I%20want%20the%20MSBTE%20Important%20Question%20Bank" target="_blank" rel="noopener noreferrer" style="color: #1d4ed8; font-weight: 800; text-decoration: underline;">70832 36221</a>
                </p>
            </div>

            <!-- Actions -->
            <div style="display: flex; flex-direction: column; gap: 0.6rem;">
                <a href="https://wa.me/917083236221?text=Hello%2C%20I%20want%20the%20MSBTE%20Important%20Question%20Bank" target="_blank" rel="noopener noreferrer"
                    id="contactQbWhatsappBtn"
                    style="display: flex; align-items: center; justify-content: center; gap: 0.5rem; width: 100%; background: #22c55e; background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); color: #ffffff; font-weight: 700; font-size: 0.95rem; padding: 0.8rem 1rem; border-radius: 0.75rem; text-decoration: none; box-shadow: 0 4px 12px rgba(34, 197, 94, 0.32); transition: all 0.2s;"
                    onmouseover="this.style.transform='translateY(-1px)'; this.style.boxShadow='0 6px 16px rgba(34, 197, 94, 0.42)'"
                    onmouseout="this.style.transform='none'; this.style.boxShadow='0 4px 12px rgba(34, 197, 94, 0.32)'">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" style="width: 1.2rem; height: 1.2rem; fill: #ffffff;" aria-hidden="true">
                        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
                    </svg>
                    <span>👉 Contact on WhatsApp</span>
                </a>

                <button id="denyQbWhatsappBtn"
                    style="width: 100%; background: #f8fafc; color: #4b5563; font-weight: 600; font-size: 0.85rem; padding: 0.65rem 1rem; border: 1px solid #e2e8f0; border-radius: 0.75rem; cursor: pointer; transition: all 0.2s;"
                    onmouseover="this.style.backgroundColor='#e2e8f0'; this.style.color='#111827'"
                    onmouseout="this.style.backgroundColor='#f8fafc'; this.style.color='#4b5563'">
                    Maybe Later
                </button>
            </div>
        </div>
    </div>
    `;

    const div = document.createElement('div');
    div.innerHTML = popupHTML;
    document.body.appendChild(div);

    const appPopup = document.getElementById('academiaAppPopup');
    const communityPopup = document.getElementById('whatsappPopup');
    const qbPopup = document.getElementById('questionBankPopup');

    const installAppBtn = document.getElementById('installAcademiaAppBtn');
    const alreadyAppBtn = document.getElementById('alreadyInstalledAppBtn');
    const closeAppBtn = document.getElementById('closeAppPopupBtn');

    const followBtn = document.getElementById('followWhatsappBtn');
    const alreadyBtn = document.getElementById('alreadyFollowedBtn');
    const closeBtn = document.getElementById('closePopupBtn');

    const contactQbBtn = document.getElementById('contactQbWhatsappBtn');
    const denyQbBtn = document.getElementById('denyQbWhatsappBtn');
    const closeQbBtn = document.getElementById('closeQbPopupBtn');

    let isAnyModalOpen = false;

    function openModal(modal) {
        if (!modal || isAnyModalOpen) return;
        isAnyModalOpen = true;

        modal.classList.remove('hidden');
        modal.style.display = 'flex';

        setTimeout(() => {
            modal.classList.remove('opacity-0');
            modal.style.opacity = '1';

            const content = modal.firstElementChild || modal.querySelector('div');
            if (content) {
                content.classList.remove('scale-95');
                content.classList.add('scale-100');
                content.style.transform = 'scale(1)';
            }
        }, 15);
    }

    function closeModal(modal, onClosed) {
        if (!modal) return;
        modal.classList.add('opacity-0');
        modal.style.opacity = '0';

        const content = modal.firstElementChild || modal.querySelector('div');
        if (content) {
            content.classList.remove('scale-100');
            content.classList.add('scale-95');
            content.style.transform = 'scale(0.95)';
        }

        setTimeout(() => {
            modal.classList.add('hidden');
            modal.style.display = 'none';
            isAnyModalOpen = false;
            if (typeof onClosed === 'function') onClosed();
        }, 300);
    }

    // --- POPUP 0: Academia App Event Listeners ---
    if (installAppBtn) {
        installAppBtn.addEventListener('click', () => {
            localStorage.setItem('mniAcademiaAppInstalled', 'true');
            closeModal(appPopup, triggerNextAfterApp);
        });
    }

    if (alreadyAppBtn) {
        alreadyAppBtn.addEventListener('click', () => {
            localStorage.setItem('mniAcademiaAppLastDismissed', Date.now().toString());
            closeModal(appPopup, triggerNextAfterApp);
        });
    }

    if (closeAppBtn) {
        closeAppBtn.addEventListener('click', () => {
            localStorage.setItem('mniAcademiaAppLastDismissed', Date.now().toString());
            closeModal(appPopup, triggerNextAfterApp);
        });
    }

    appPopup.addEventListener('click', (e) => {
        if (e.target === appPopup) {
            localStorage.setItem('mniAcademiaAppLastDismissed', Date.now().toString());
            closeModal(appPopup, triggerNextAfterApp);
        }
    });

    // --- POPUP 1: Community Event Listeners ---
    if (followBtn) {
        followBtn.addEventListener('click', () => {
            localStorage.setItem('mniCommunityPopupFollowed', 'true');
            closeModal(communityPopup, triggerQbIfEligible);
        });
    }

    if (alreadyBtn) {
        alreadyBtn.addEventListener('click', () => {
            localStorage.setItem('mniCommunityPopupFollowed', 'true');
            closeModal(communityPopup, triggerQbIfEligible);
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            localStorage.setItem('mniCommunityPopupLastDismissed', Date.now().toString());
            closeModal(communityPopup, triggerQbIfEligible);
        });
    }

    communityPopup.addEventListener('click', (e) => {
        if (e.target === communityPopup) {
            localStorage.setItem('mniCommunityPopupLastDismissed', Date.now().toString());
            closeModal(communityPopup, triggerQbIfEligible);
        }
    });

    // --- POPUP 2: Question Bank Event Listeners ---
    if (contactQbBtn) {
        contactQbBtn.addEventListener('click', () => {
            localStorage.setItem('msbteQuestionBankContacted', 'true');
            closeModal(qbPopup);
        });
    }

    if (denyQbBtn) {
        denyQbBtn.addEventListener('click', () => {
            localStorage.setItem('msbteQuestionBankPopupLastShown', Date.now().toString());
            closeModal(qbPopup);
        });
    }

    if (closeQbBtn) {
        closeQbBtn.addEventListener('click', () => {
            localStorage.setItem('msbteQuestionBankPopupLastShown', Date.now().toString());
            closeModal(qbPopup);
        });
    }

    qbPopup.addEventListener('click', (e) => {
        if (e.target === qbPopup) {
            localStorage.setItem('msbteQuestionBankPopupLastShown', Date.now().toString());
            closeModal(qbPopup);
        }
    });

    // Global Escape Key Handler
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (appPopup && appPopup.style.display === 'flex') {
                localStorage.setItem('mniAcademiaAppLastDismissed', Date.now().toString());
                closeModal(appPopup, triggerNextAfterApp);
            } else if (communityPopup && communityPopup.style.display === 'flex') {
                localStorage.setItem('mniCommunityPopupLastDismissed', Date.now().toString());
                closeModal(communityPopup, triggerQbIfEligible);
            } else if (qbPopup && qbPopup.style.display === 'flex') {
                localStorage.setItem('msbteQuestionBankPopupLastShown', Date.now().toString());
                closeModal(qbPopup);
            }
        }
    });

    // --- State Checking & Scheduling ---
    const now = Date.now();
    const twentyFourHours = 24 * 60 * 60 * 1000;

    const isAppInstalled = localStorage.getItem('mniAcademiaAppInstalled') === 'true';
    const lastAppDismissed = localStorage.getItem('mniAcademiaAppLastDismissed');
    const canShowApp = !isAppInstalled && (!lastAppDismissed || (now - parseInt(lastAppDismissed, 10)) > twentyFourHours);

    const isCommunityFollowed = localStorage.getItem('mniCommunityPopupFollowed') === 'true';
    const lastCommunityDismissed = localStorage.getItem('mniCommunityPopupLastDismissed');
    const canShowCommunity = !isCommunityFollowed && (!lastCommunityDismissed || (now - parseInt(lastCommunityDismissed, 10)) > twentyFourHours);

    const isQbContacted = localStorage.getItem('msbteQuestionBankContacted') === 'true';
    const lastQbDismissed = localStorage.getItem('msbteQuestionBankPopupLastShown');
    const canShowQb = !isQbContacted && (!lastQbDismissed || (now - parseInt(lastQbDismissed, 10)) > twentyFourHours);

    function triggerNextAfterApp() {
        if (canShowCommunity) {
            setTimeout(() => {
                openModal(communityPopup);
            }, 12000);
        } else if (canShowQb) {
            setTimeout(() => {
                openModal(qbPopup);
            }, 12000);
        }
    }

    function triggerQbIfEligible() {
        if (canShowQb) {
            setTimeout(() => {
                openModal(qbPopup);
            }, 12000); // Friendly 12-second grace period after community popup closes
        }
    }

    if (canShowApp) {
        // Show Official Academia Android App Promo first
        setTimeout(() => {
            openModal(appPopup);
        }, 2200);
    } else if (canShowCommunity) {
        // App popup already handled, show community popup next
        setTimeout(() => {
            openModal(communityPopup);
        }, 2200);
    } else if (canShowQb) {
        // Community popup already followed/dismissed, show Question Bank popup directly
        setTimeout(() => {
            openModal(qbPopup);
        }, 2500);
    }

})();
