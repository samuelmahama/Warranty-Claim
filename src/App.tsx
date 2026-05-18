import { ChangeEvent, DragEvent, FormEvent, useRef, useState } from 'react';

function App() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const showPreview = (name: string) => {
    setFileName(name);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files?.[0]) {
      showPreview(event.target.files[0].name);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);
    if (event.dataTransfer.files?.[0]) {
      showPreview(event.dataTransfer.files[0].name);
    }
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleRemoveFile = () => {
    setFileName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert('Claim submitted successfully! A confirmation has been sent to your email.');
    event.currentTarget.reset();
    handleRemoveFile();
  };

  return (
    <>
      <header className="bg-primary text-white w-full sticky top-0 z-50">
        <div className="max-w-container-max mx-auto px-gutter py-3 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <span className="text-2xl font-extrabold tracking-tight">TrustClaim</span>
            <nav className="hidden md:flex items-center gap-6">
              <a className="text-label-md hover:text-accent transition-colors" href="#">
                My Claims
              </a>
              <a className="text-label-md border-b-2 border-accent pb-1" href="#">
                File New Claim
              </a>
              <a className="text-label-md hover:text-accent transition-colors" href="#">
                Support
              </a>
            </nav>
          </div>
          <div></div>
        </div>
      </header>

      <section className="bg-banner-orange relative overflow-hidden h-[300px] md:h-[400px] flex items-center">
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-20 pointer-events-none">
          <div className="absolute right-10 top-10 rotate-12">
            <span className="material-symbols-outlined text-[150px] text-white">headphones</span>
          </div>
          <div className="absolute right-40 bottom-10 -rotate-12">
            <span className="material-symbols-outlined text-[100px] text-white">watch</span>
          </div>
        </div>
        <div className="max-w-container-max mx-auto px-gutter w-full relative z-10">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-2">Simplify Your Warranty Claims.</h1>
            <p className="text-xl md:text-2xl font-bold opacity-90">Fast, Secure, Reliable</p>
          </div>
        </div>
      </section>

      <section className="max-w-container-max mx-auto px-gutter -mt-16 md:-mt-24 relative z-20 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-5 flex flex-col h-full shadow-md">
            <h3 className="text-xl font-bold mb-3 text-gray-900">Electronics</h3>
            <div className="flex-grow mb-4 overflow-hidden bg-gray-100 aspect-square relative">
              <img
                alt="Electronics"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjuDWeF7ywtqLJXyOdbBn63wkivq_KlR5Bi2pNrFeeG503NBfnoN87_NYpCUdvvpWFt7n_KKqpMdDfptTmbaP5iKAnV-tIzm2ysvW_tB5PFg7Ah2Eyc4phxA9fofPeRuUWyh4HrnCE79XWPlqaNfJ7rHMaotMnw6WqLckDya3VCi9ReadSELJ6J13WdY0ro_DmmZOrz--cLXPdSbhD-Gq1D6wC4xU3hcTfKMGyXy2--wXszGALnEroDF7n42zcR8dqIQsuopgGFw"
              />
            </div>
            <a className="text-secondary text-sm font-bold hover:text-secondary-dark hover:underline mt-auto" href="#">
              Start Claim
            </a>
          </div>

          <div className="bg-white p-5 flex flex-col h-full shadow-md">
            <h3 className="text-xl font-bold mb-3 text-gray-900">Home Appliances</h3>
            <div className="flex-grow mb-4 overflow-hidden bg-gray-100 aspect-square relative">
              <img
                alt="Home Appliances"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9HLWjuIJDXTw6KQdpa6hd5y0Wsq0tkMqfithhkdIN7hUCkhIPhzrAz7KQwcvNNlLIj_6OEP8XAFD0-1dY3-lPdRIppwIHIMatMIStLU7TiOlT0rMMQxeC6-NBq3rr9mDevyVLXdvCRKVXNp0IWSk02D-Hq65tR3L1kgL8PPvgGAJiRo21n9Ic6_IhvO-iHI_2XmJGkYYsTPab730p5ZPXaSk6Tr_5kLQfArXTEgnMbuX6yKEqU_-M17rwUBwuEgwlcxflyp4JGQ"
              />
            </div>
            <a className="text-secondary text-sm font-bold hover:text-secondary-dark hover:underline mt-auto" href="#">
              View Details
            </a>
          </div>

          <div className="bg-white p-5 flex flex-col h-full shadow-md">
            <h3 className="text-xl font-bold mb-3 text-gray-900">Kitchen &amp; Dining</h3>
            <div className="flex-grow mb-4 overflow-hidden bg-gray-100 aspect-square relative">
              <img
                alt="Kitchen & Dining"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhPrPOlLsmupDg65bldNNIPqkwAQJSTV3pN7U6G1TW3aQhMHFkL6mSJ7TekcZC7yCxJ6pTVRrB9vIihHTJdf4psxjiDVW7v1BwILglLugzvm58lz5nf-g_sEH2qf3Vyy1j80LuoAaZiV56p9QFDin_TBFgCrK04Cfs0cNJWpMuvBxZ5mLorfq9HpkfsJfdDNV5XKBDoCiv-X3FE-aWe_qUuCeivzfapM_6jLaTeA0Dt7TMCNRTs9C0b-PXlGpOY6kcwgEIcZx0Aw"
              />
            </div>
            <a className="text-secondary text-sm font-bold hover:text-secondary-dark hover:underline mt-auto" href="#">
              Start Claim
            </a>
          </div>

          <div className="bg-white p-5 flex flex-col h-full shadow-md">
            <h3 className="text-xl font-bold mb-3 text-gray-900">Tools &amp; Hardware</h3>
            <div className="flex-grow mb-4 overflow-hidden bg-gray-100 aspect-square relative">
              <img
                alt="Tools & Hardware"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRXocmeIg0U_fKwQuSyEkml_8S_YTauq5Oe5-X6t0EfEqVXsSs8dm5_fydjCZ-43nVip2Ecvk-r6l8dp2Oiak2KliHiYO2WJCXPRF05E6ShSB44eJIbK8367hRhrbE_MwQvIg3wp7P2S-owkhM_PMzMYwPvH5QiGNAAPWkHVZb5NM-SbRgbu7Mzrft3Uhx9IRDnLLsMEiWWE9VXJIhYgI4VlQiqQFMGVZ5Wb65w8uPcZOQOE1iTTLKvFsY6rQCzcufqrTLUzWzWA"
              />
            </div>
            <a className="text-secondary text-sm font-bold hover:text-secondary-dark hover:underline mt-auto" href="#">
              View Details
            </a>
          </div>
        </div>
      </section>

      <main className="flex-grow w-full max-w-container-max mx-auto px-4 md:px-gutter pb-stack-lg relative z-20">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-grow">
            <div className="bg-white amazon-shadow border border-outline-variant rounded-t-xl px-8 py-6 flex items-center justify-between overflow-x-auto whitespace-nowrap gap-8">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs">1</div>
                <span className="font-bold text-sm text-primary">Claim Details</span>
              </div>
              <div className="h-[1px] flex-grow bg-outline-variant min-w-[20px]"></div>
              <div className="flex items-center gap-3 opacity-40">
                <div className="w-7 h-7 rounded-full bg-slate-200 text-on-surface-variant flex items-center justify-center font-bold text-xs">2</div>
                <span className="font-bold text-sm">Review</span>
              </div>
              <div className="h-[1px] flex-grow bg-outline-variant min-w-[20px]"></div>
              <div className="flex items-center gap-3 opacity-40">
                <div className="w-7 h-7 rounded-full bg-slate-200 text-on-surface-variant flex items-center justify-center font-bold text-xs">3</div>
                <span className="font-bold text-sm">Submit</span>
              </div>
            </div>

            <div className="bg-white amazon-shadow border-x border-b border-outline-variant rounded-b-xl p-8 md:p-10">
              <form className="space-y-8" id="warrantyClaimForm" onSubmit={handleSubmit}>
                <div>
                  <h2 className="text-lg font-bold text-primary border-b border-outline-variant pb-3 mb-6">Contact Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-on-surface" htmlFor="full_name">
                        Full Name
                      </label>
                      <input
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg font-body-md form-focus transition-all"
                        id="full_name"
                        name="full_name"
                        placeholder="Jane Doe"
                        required
                        type="text"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-on-surface" htmlFor="email">
                        Email Address
                      </label>
                      <input
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg font-body-md form-focus transition-all"
                        id="email"
                        name="email"
                        placeholder="jane@example.com"
                        required
                        type="email"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-on-surface" htmlFor="phone">
                        Phone Number
                      </label>
                      <input
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg font-body-md form-focus transition-all"
                        id="phone"
                        name="phone"
                        placeholder="(555) 000-0000"
                        required
                        type="tel"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-primary border-b border-outline-variant pb-3 mb-6">Product Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-on-surface" htmlFor="product_name">
                        Product Name
                      </label>
                      <input
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg font-body-md form-focus transition-all"
                        id="product_name"
                        name="product_name"
                        placeholder="UltraClean Pro Vacuum"
                        required
                        type="text"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-on-surface" htmlFor="model_number">
                        Product Model / Serial Number
                      </label>
                      <input
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg font-body-md form-focus transition-all"
                        id="model_number"
                        name="model_number"
                        placeholder="SN-8829-XL"
                        required
                        type="text"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-on-surface" htmlFor="purchase_date">
                        Date of Purchase
                      </label>
                      <input
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg font-body-md form-focus transition-all"
                        id="purchase_date"
                        name="purchase_date"
                        required
                        type="date"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 mt-6">
                    <label className="text-sm font-bold text-on-surface" htmlFor="issue_desc">
                      Issue Description
                    </label>
                    <textarea
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-lg font-body-md form-focus transition-all resize-none"
                      id="issue_desc"
                      name="issue_desc"
                      placeholder="Please describe the defect or issue in detail..."
                      required
                      rows={4}
                    />
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-primary border-b border-outline-variant pb-3 mb-6">Supporting Documents</h2>
                  <div
                    className={`border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group ${
                      dragActive ? 'bg-secondary/5 border-secondary' : ''
                    }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <span className="material-symbols-outlined text-4xl text-slate-400 mb-2 group-hover:scale-110 transition-transform">
                      cloud_upload
                    </span>
                    <p className="font-bold text-on-surface mb-1">Upload Receipt or Invoice</p>
                    <p className="text-sm text-on-surface-variant mb-4">Drag and drop files or click to browse</p>
                    <label className="bg-primary text-on-primary px-6 py-2 rounded-lg text-sm font-bold cursor-pointer hover:bg-primary-light transition-colors" htmlFor="file-upload">
                      Choose File
                    </label>
                    <input
                      accept="image/*,.pdf"
                      className="hidden"
                      id="file-upload"
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                    />
                    <p className="mt-4 text-[11px] uppercase tracking-wider text-on-surface-variant font-bold opacity-60">
                      Max size 5MB (JPG, PNG, PDF)
                    </p>
                  </div>
                  {fileName ? (
                    <div className="mt-4 p-4 bg-secondary/5 border border-secondary/20 rounded-lg flex items-center justify-between" id="file-preview">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-secondary">description</span>
                        <span className="text-sm font-bold text-on-surface">{fileName}</span>
                      </div>
                      <button className="text-red-600 text-xs font-bold hover:underline" id="remove-file" type="button" onClick={handleRemoveFile}>
                        Remove
                      </button>
                    </div>
                  ) : null}
                </div>

                <div className="pt-8 flex flex-col md:flex-row items-center justify-end gap-6 border-t border-outline-variant">
                  <button className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors" type="button">
                    Save as Draft
                  </button>
                  <button className="w-full md:w-auto bg-secondary text-white px-12 py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-secondary-dark active:scale-95 transition-all flex items-center justify-center gap-2" type="submit">
                    Submit Claim
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          <aside className="w-full lg:w-[350px] space-y-6">
            <div className="bg-white border border-outline-variant amazon-shadow rounded-xl p-6">
              <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-accent">info</span>
                Claim Guidelines
              </h3>
              <ul className="space-y-4 text-sm text-on-surface-variant">
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-secondary text-lg">check_circle</span>
                  <span>Ensure your serial number is clearly visible in photos if requested later.</span>
                </li>
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-secondary text-lg">check_circle</span>
                  <span>Keep the physical product until your claim is officially resolved.</span>
                </li>
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-secondary text-lg">check_circle</span>
                  <span>Receipt must show the date of purchase and vendor name clearly.</span>
                </li>
              </ul>
            </div>

            <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-6">
              <h3 className="font-bold text-primary mb-2">Need immediate help?</h3>
              <p className="text-sm text-on-surface-variant mb-4">Our specialists are available 24/7 via live chat.</p>
              <button className="w-full bg-white border border-secondary text-secondary font-bold py-2 rounded-lg text-sm hover:bg-secondary hover:text-white transition-colors">
                Start Live Chat
              </button>
            </div>

            <div className="bg-white border border-outline-variant amazon-shadow rounded-xl p-6 flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-4xl text-primary mb-2">verified_user</span>
              <p className="font-bold text-primary text-sm">Secure Transmission</p>
              <p className="text-xs text-on-surface-variant mt-1">Your data is encrypted end-to-end with enterprise-grade SSL.</p>
            </div>
          </aside>
        </div>
      </main>

      <footer className="bg-primary text-white w-full mt-auto">
        <div className="max-w-container-max mx-auto px-gutter py-12 flex flex-col md:flex-row justify-between gap-12">
          <div className="flex flex-col gap-4 max-w-sm">
            <span className="text-2xl font-extrabold tracking-tight">TrustClaim</span>
            <p className="text-sm text-white/60">
              The industry standard for warranty resolution and protection management. Empowering consumers and brands since 2018.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="flex flex-col gap-3">
              <span className="font-bold text-xs uppercase tracking-widest text-accent">Company</span>
              <a className="text-sm text-white/80 hover:text-white transition-colors" href="#">
                About Us
              </a>
              <a className="text-sm text-white/80 hover:text-white transition-colors" href="#">
                Careers
              </a>
              <a className="text-sm text-white/80 hover:text-white transition-colors" href="#">
                Press
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-bold text-xs uppercase tracking-widest text-accent">Support</span>
              <a className="text-sm text-white/80 hover:text-white transition-colors" href="#">
                Help Center
              </a>
              <a className="text-sm text-white/80 hover:text-white transition-colors" href="#">
                Contact Us
              </a>
              <a className="text-sm text-white/80 hover:text-white transition-colors" href="#">
                Status
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-bold text-xs uppercase tracking-widest text-accent">Legal</span>
              <a className="text-sm text-white/80 hover:text-white transition-colors" href="#">
                Privacy Policy
              </a>
              <a className="text-sm text-white/80 hover:text-white transition-colors" href="#">
                Terms of Service
              </a>
              <a className="text-sm text-white/80 hover:text-white transition-colors" href="#">
                Security
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-6">
          <div className="max-w-container-max mx-auto px-gutter flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
            <p>© 2024 TrustClaim Warranty Services. All rights reserved.</p>
            <div className="flex gap-6">
              <a className="hover:text-white" href="#">
                English (US)
              </a>
              <a className="hover:text-white" href="#">
                USD - $
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
