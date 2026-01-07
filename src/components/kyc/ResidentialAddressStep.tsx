import { useFormContext, Controller } from "react-hook-form";
import { ProfileSetupFormData } from "@/schemas/profileSetupSchemas";
import CountrySelect from "../CountrySelect";
import StateSelect from "../StateSelect";
import CitySelect from "../CitySelect";


const ResidentialAddressStep = () => {
  const {
    register,
    control,
    watch,
    formState: { errors },
  } = useFormContext<ProfileSetupFormData>();

  // Watch country and state values for dependent dropdowns
  const selectedCountry = watch("residentialAddress.country");
  const selectedState = watch("residentialAddress.state");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl text-center text-[#00353E]  mb-10 mt-10 md:mt-20">Residential Address</h1>
      </div>

      <div className="space-y-6">
        {/* Country and State Row */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Country */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Country
            </label>
            <Controller
              name="residentialAddress.country"
              control={control}
              render={({ field }) => (
                <CountrySelect
                  value={field.value}
                  onChange={field.onChange}
                  error={!!errors.residentialAddress?.country}
                />
              )}
            />
            {errors.residentialAddress?.country && (
              <p className="text-red-500 text-sm">
                {errors.residentialAddress.country.message}
              </p>
            )}
          </div>

          {/* State/Province */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              State/province
            </label>
            <Controller
              name="residentialAddress.state"
              control={control}
              render={({ field }) => (
                <StateSelect
                  countryCode={selectedCountry}
                  value={field.value}
                  onChange={field.onChange}
                  error={!!errors.residentialAddress?.state}
                />
              )}
            />
            {errors.residentialAddress?.state && (
              <p className="text-red-500 text-sm">
                {errors.residentialAddress.state.message}
              </p>
            )}
          </div>
        </div>

        {/* City and Zip Row */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* City */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              City
            </label>
            <Controller
              name="residentialAddress.city"
              control={control}
              render={({ field }) => (
                <CitySelect
                  countryCode={selectedCountry}
                  stateCode={selectedState}
                  value={field.value}
                  onChange={field.onChange}
                  error={!!errors.residentialAddress?.city}
                />
              )}
            />
            {errors.residentialAddress?.city && (
              <p className="text-red-500 text-sm">
                {errors.residentialAddress.city.message}
              </p>
            )}
          </div>

          {/* Zip/Postal Code */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Zip/postal code
            </label>
            <input
              {...register("residentialAddress.zipCode")}
              placeholder="Enter number"
              className={`w-full px-3 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#0197B2] focus:border-transparent transition-all ${
                errors.residentialAddress?.zipCode 
                  ? "border-red-500 bg-red-50" 
                  : "hover:border-gray-400"
              }`}
            />
            {errors.residentialAddress?.zipCode && (
              <p className="text-red-500 text-sm">
                {errors.residentialAddress.zipCode.message}
              </p>
            )}
          </div>
        </div>

        {/* Full Address */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Address
          </label>
          <input
            {...register("residentialAddress.address")}
            placeholder="Enter full address"
            className={`w-full px-3 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#0197B2] focus:border-transparent transition-all ${
              errors.residentialAddress?.address 
                ? "border-red-500 bg-red-50" 
                : "hover:border-gray-400"
            }`}
          />
          {errors.residentialAddress?.address && (
            <p className="text-red-500 text-sm">
              {errors.residentialAddress.address.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResidentialAddressStep;