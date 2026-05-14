import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ChevronLeft, CheckCircle, AlertCircle } from 'lucide-react'

const warrantyClaimSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 characters'),
  address: z.string().min(5, 'Address is required'),
  productName: z.string().min(1, 'Product name is required'),
  modelNumber: z.string().min(1, 'Model number is required'),
  dateOfPurchase: z.string().min(1, 'Date of purchase is required'),
  placeOfPurchase: z.string().min(1, 'Place of purchase is required'),
  issueDescription: z.string().min(10, 'Please describe the issue in detail (at least 10 characters)'),
  proofOfPurchase: z.instanceof(FileList).refine((files) => files?.length > 0, 'Proof of purchase is required'),
  comments: z.string().optional(),
})

type WarrantyClaimFormData = z.infer<typeof warrantyClaimSchema>

interface ContactSalesProps {
  onBackHome?: () => void
}

export function ContactSales({ onBackHome }: ContactSalesProps) {
  const [submitted, setSubmitted] = useState(false)
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<WarrantyClaimFormData>({
    resolver: zodResolver(warrantyClaimSchema),
  })

  const onSubmit = async (data: WarrantyClaimFormData) => {
    try {
      console.log('Form submitted:', data)
      setSubmitted(true)
      reset()
      
      setTimeout(() => setSubmitted(false), 5000)
    } catch (error) {
      console.error('Error submitting form:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0e27] via-[#0f1535] to-[#0a0e27] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Back to Home Link */}
        <button
          onClick={onBackHome}
          className="flex items-center gap-2 text-[#00d4ff] hover:text-[#0088ff] mb-12 font-semibold transition-colors duration-200 group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>

        {/* Page Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-[#0088ff]/10 border border-[#0088ff]/30 rounded-full">
            <span className="text-[#00d4ff] text-sm font-semibold">QUICK & EASY PROCESS</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
            <span className="text-white">Warranty Claim </span>
            <br />
            <span className="bg-gradient-to-r from-[#0088ff] to-[#00d4ff] bg-clip-text text-transparent">Form</span>
          </h1>
          <p className="text-[#7c8aaa] text-lg max-w-2xl mx-auto">
            Submit your warranty claim in minutes. We'll review and process your request quickly to get you back on track.
          </p>
        </div>

        {/* Success Message */}
        {submitted && (
          <div className="mb-8 p-6 bg-gradient-to-r from-green-500/10 to-green-500/5 border border-green-500/30 rounded-xl flex items-start gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-green-400 font-semibold mb-1">Success!</h3>
              <p className="text-green-300/80">Your warranty claim has been submitted successfully. We'll process it shortly and contact you soon.</p>
            </div>
          </div>
        )}

        {/* Form Container */}
        <div className="bg-gradient-to-br from-[#0f1535]/50 to-[#1a1f4b]/50 border border-[#0088ff]/20 rounded-2xl p-8 sm:p-10 backdrop-blur-sm">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
            {/* Personal Information Section */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-1 w-8 bg-gradient-to-r from-[#0088ff] to-[#00d4ff] rounded-full"></div>
                <h2 className="text-2xl font-bold text-white">Personal Information</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="sm:col-span-2">
                  <label className="block text-[#00d4ff] font-semibold mb-3 text-sm uppercase tracking-wider">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    {...register('name')}
                    className={`w-full px-4 py-3 bg-[#0a0e27]/50 border rounded-lg text-white placeholder-[#4a5578] focus:outline-none transition-all duration-200 ${
                      errors.name 
                        ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                        : 'border-[#0088ff]/30 focus:border-[#0088ff] focus:ring-2 focus:ring-[#0088ff]/20'
                    }`}
                  />
                  {errors.name && (
                    <div className="flex items-center gap-2 text-red-400 text-sm mt-2">
                      <AlertCircle className="w-4 h-4" />
                      {errors.name.message}
                    </div>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[#00d4ff] font-semibold mb-3 text-sm uppercase tracking-wider">
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    {...register('email')}
                    className={`w-full px-4 py-3 bg-[#0a0e27]/50 border rounded-lg text-white placeholder-[#4a5578] focus:outline-none transition-all duration-200 ${
                      errors.email 
                        ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                        : 'border-[#0088ff]/30 focus:border-[#0088ff] focus:ring-2 focus:ring-[#0088ff]/20'
                    }`}
                  />
                  {errors.email && (
                    <div className="flex items-center gap-2 text-red-400 text-sm mt-2">
                      <AlertCircle className="w-4 h-4" />
                      {errors.email.message}
                    </div>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-[#00d4ff] font-semibold mb-3 text-sm uppercase tracking-wider">
                    Phone <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    {...register('phone')}
                    className={`w-full px-4 py-3 bg-[#0a0e27]/50 border rounded-lg text-white placeholder-[#4a5578] focus:outline-none transition-all duration-200 ${
                      errors.phone 
                        ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                        : 'border-[#0088ff]/30 focus:border-[#0088ff] focus:ring-2 focus:ring-[#0088ff]/20'
                    }`}
                  />
                  {errors.phone && (
                    <div className="flex items-center gap-2 text-red-400 text-sm mt-2">
                      <AlertCircle className="w-4 h-4" />
                      {errors.phone.message}
                    </div>
                  )}
                </div>

                {/* Address */}
                <div>
                  <label className="block text-[#00d4ff] font-semibold mb-3 text-sm uppercase tracking-wider">
                    Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="123 Main St, City, State"
                    {...register('address')}
                    className={`w-full px-4 py-3 bg-[#0a0e27]/50 border rounded-lg text-white placeholder-[#4a5578] focus:outline-none transition-all duration-200 ${
                      errors.address 
                        ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                        : 'border-[#0088ff]/30 focus:border-[#0088ff] focus:ring-2 focus:ring-[#0088ff]/20'
                    }`}
                  />
                  {errors.address && (
                    <div className="flex items-center gap-2 text-red-400 text-sm mt-2">
                      <AlertCircle className="w-4 h-4" />
                      {errors.address.message}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#0088ff]/30 to-transparent"></div>

            {/* Product Details Section */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-1 w-8 bg-gradient-to-r from-[#0088ff] to-[#00d4ff] rounded-full"></div>
                <h2 className="text-2xl font-bold text-white">Product Details</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                {/* Product Name */}
                <div>
                  <label className="block text-[#00d4ff] font-semibold mb-3 text-sm uppercase tracking-wider">
                    Product Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Refrigerator Model XYZ"
                    {...register('productName')}
                    className={`w-full px-4 py-3 bg-[#0a0e27]/50 border rounded-lg text-white placeholder-[#4a5578] focus:outline-none transition-all duration-200 ${
                      errors.productName 
                        ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                        : 'border-[#0088ff]/30 focus:border-[#0088ff] focus:ring-2 focus:ring-[#0088ff]/20'
                    }`}
                  />
                  {errors.productName && (
                    <div className="flex items-center gap-2 text-red-400 text-sm mt-2">
                      <AlertCircle className="w-4 h-4" />
                      {errors.productName.message}
                    </div>
                  )}
                </div>

                {/* Model Number */}
                <div>
                  <label className="block text-[#00d4ff] font-semibold mb-3 text-sm uppercase tracking-wider">
                    Model Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="ABC-123-XYZ"
                    {...register('modelNumber')}
                    className={`w-full px-4 py-3 bg-[#0a0e27]/50 border rounded-lg text-white placeholder-[#4a5578] focus:outline-none transition-all duration-200 ${
                      errors.modelNumber 
                        ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                        : 'border-[#0088ff]/30 focus:border-[#0088ff] focus:ring-2 focus:ring-[#0088ff]/20'
                    }`}
                  />
                  {errors.modelNumber && (
                    <div className="flex items-center gap-2 text-red-400 text-sm mt-2">
                      <AlertCircle className="w-4 h-4" />
                      {errors.modelNumber.message}
                    </div>
                  )}
                </div>

                {/* Date of Purchase */}
                <div>
                  <label className="block text-[#00d4ff] font-semibold mb-3 text-sm uppercase tracking-wider">
                    Date of Purchase <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="date"
                    {...register('dateOfPurchase')}
                    className={`w-full px-4 py-3 bg-[#0a0e27]/50 border rounded-lg text-white placeholder-[#4a5578] focus:outline-none transition-all duration-200 ${
                      errors.dateOfPurchase 
                        ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                        : 'border-[#0088ff]/30 focus:border-[#0088ff] focus:ring-2 focus:ring-[#0088ff]/20'
                    }`}
                  />
                  {errors.dateOfPurchase && (
                    <div className="flex items-center gap-2 text-red-400 text-sm mt-2">
                      <AlertCircle className="w-4 h-4" />
                      {errors.dateOfPurchase.message}
                    </div>
                  )}
                </div>

                {/* Place of Purchase */}
                <div>
                  <label className="block text-[#00d4ff] font-semibold mb-3 text-sm uppercase tracking-wider">
                    Place of Purchase <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Retailer or online store"
                    {...register('placeOfPurchase')}
                    className={`w-full px-4 py-3 bg-[#0a0e27]/50 border rounded-lg text-white placeholder-[#4a5578] focus:outline-none transition-all duration-200 ${
                      errors.placeOfPurchase 
                        ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                        : 'border-[#0088ff]/30 focus:border-[#0088ff] focus:ring-2 focus:ring-[#0088ff]/20'
                    }`}
                  />
                  {errors.placeOfPurchase && (
                    <div className="flex items-center gap-2 text-red-400 text-sm mt-2">
                      <AlertCircle className="w-4 h-4" />
                      {errors.placeOfPurchase.message}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#0088ff]/30 to-transparent"></div>

            {/* Issue Details Section */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-1 w-8 bg-gradient-to-r from-[#0088ff] to-[#00d4ff] rounded-full"></div>
                <h2 className="text-2xl font-bold text-white">Issue Details</h2>
              </div>
              <div className="space-y-6">
                {/* Issue Description */}
                <div>
                  <label className="block text-[#00d4ff] font-semibold mb-3 text-sm uppercase tracking-wider">
                    Issue Description <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    placeholder="Please describe the issue you're experiencing in detail..."
                    rows={5}
                    {...register('issueDescription')}
                    className={`w-full px-4 py-3 bg-[#0a0e27]/50 border rounded-lg text-white placeholder-[#4a5578] focus:outline-none transition-all duration-200 resize-none ${
                      errors.issueDescription 
                        ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                        : 'border-[#0088ff]/30 focus:border-[#0088ff] focus:ring-2 focus:ring-[#0088ff]/20'
                    }`}
                  />
                  {errors.issueDescription && (
                    <div className="flex items-center gap-2 text-red-400 text-sm mt-2">
                      <AlertCircle className="w-4 h-4" />
                      {errors.issueDescription.message}
                    </div>
                  )}
                </div>

                {/* Proof of Purchase */}
                <div>
                  <label className="block text-[#00d4ff] font-semibold mb-3 text-sm uppercase tracking-wider">
                    Proof of Purchase <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      {...register('proofOfPurchase')}
                      className={`w-full px-4 py-3 bg-[#0a0e27]/50 border rounded-lg text-white placeholder-[#4a5578] focus:outline-none transition-all duration-200 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-[#0088ff]/20 file:text-[#00d4ff] hover:file:bg-[#0088ff]/30 ${
                        errors.proofOfPurchase 
                          ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                          : 'border-[#0088ff]/30 focus:border-[#0088ff] focus:ring-2 focus:ring-[#0088ff]/20'
                      }`}
                    />
                  </div>
                  <p className="text-[#7c8aaa] text-sm mt-2">Upload receipt, invoice, or warranty card (PNG, JPG, PDF)</p>
                  {errors.proofOfPurchase && (
                    <div className="flex items-center gap-2 text-red-400 text-sm mt-2">
                      <AlertCircle className="w-4 h-4" />
                      {errors.proofOfPurchase.message}
                    </div>
                  )}
                </div>

                {/* Comments */}
                <div>
                  <label className="block text-[#00d4ff] font-semibold mb-3 text-sm uppercase tracking-wider">
                    Additional Comments (Optional)
                  </label>
                  <textarea
                    placeholder="Any other information that might help us process your claim..."
                    rows={4}
                    {...register('comments')}
                    className="w-full px-4 py-3 bg-[#0a0e27]/50 border border-[#0088ff]/30 rounded-lg text-white placeholder-[#4a5578] focus:outline-none focus:border-[#0088ff] focus:ring-2 focus:ring-[#0088ff]/20 transition-all duration-200 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-8">
              <button
                type="submit"
                className="group relative px-10 py-4 font-semibold text-white bg-gradient-to-r from-[#0088ff] to-[#00d4ff] rounded-full hover:shadow-[0_0_30px_rgba(0,136,255,0.3)] transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Submit Warranty Claim
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff] to-[#0088ff] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </form>
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center text-[#7c8aaa] text-sm">
          <p>📧 Need immediate assistance? Email us at <span className="text-[#00d4ff]">support@example.com</span></p>
        </div>
      </div>
    </div>
  )
}
