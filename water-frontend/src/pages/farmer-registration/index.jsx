import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import Header from '../../components/ui/Header';
import GlobalFilterBar from '../../components/ui/GlobalFilterBar';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const FarmerRegistration = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [registeredFarmers, setRegisteredFarmers] = useState([]);
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  
  const {
    register,
    handleSubmit,
    reset,
    watch,
    control,
    formState: { errors }
  } = useForm();

  // --- States & Districts ---
  const stateDistrictMapping = {
    maharashtra: {
      label: 'Maharashtra',
      districts: [
        { value: 'pune', label: 'Pune' },
        { value: 'mumbai', label: 'Mumbai' },
        { value: 'nashik', label: 'Nashik' },
        { value: 'aurangabad', label: 'Aurangabad' },
        { value: 'nagpur', label: 'Nagpur' },
        { value: 'kolhapur', label: 'Kolhapur' },
        { value: 'solapur', label: 'Solapur' },
        { value: 'ahmednagar', label: 'Ahmednagar' }
      ]
    },
    karnataka: {
      label: 'Karnataka',
      districts: [
        { value: 'bangalore', label: 'Bangalore' },
        { value: 'mysore', label: 'Mysore' },
        { value: 'mangalore', label: 'Mangalore' }
      ]
    },
    gujarat: {
      label: 'Gujarat',
      districts: [
        { value: 'ahmedabad', label: 'Ahmedabad' },
        { value: 'surat', label: 'Surat' },
        { value: 'vadodara', label: 'Vadodara' }
      ]
    },
    uttar_pradesh: {
      label: 'Uttar Pradesh',
      districts: [
        { value: 'lucknow', label: 'Lucknow' },
        { value: 'kanpur', label: 'Kanpur' },
        { value: 'varanasi', label: 'Varanasi' },
        { value: 'agra', label: 'Agra' }
      ]
    },
    rajasthan: {
      label: 'Rajasthan',
      districts: [
        { value: 'jaipur', label: 'Jaipur' },
        { value: 'udaipur', label: 'Udaipur' },
        { value: 'jodhpur', label: 'Jodhpur' }
      ]
    },
    punjab: {
      label: 'Punjab',
      districts: [
        { value: 'amritsar', label: 'Amritsar' },
        { value: 'ludhiana', label: 'Ludhiana' },
        { value: 'patiala', label: 'Patiala' }
      ]
    },
    tamil_nadu: {
      label: 'Tamil Nadu',
      districts: [
        { value: 'chennai', label: 'Chennai' },
        { value: 'madurai', label: 'Madurai' },
        { value: 'coimbatore', label: 'Coimbatore' }
      ]
    },
    bihar: {
      label: 'Bihar',
      districts: [
        { value: 'patna', label: 'Patna' },
        { value: 'gaya', label: 'Gaya' },
        { value: 'bhagalpur', label: 'Bhagalpur' }
      ]
    }
  };

  // --- Villages ---
  const villageMapping = {
    // Maharashtra
    pune: [
      { value: 'baramati', label: 'Baramati' },
      { value: 'shirur', label: 'Shirur' },
      { value: 'indapur', label: 'Indapur' },
      { value: 'maval', label: 'Maval' }
    ],
    mumbai: [
      { value: 'kurla', label: 'Kurla' },
      { value: 'andheri', label: 'Andheri' },
      { value: 'bandra', label: 'Bandra' }
    ],
    nashik: [
      { value: 'yeola', label: 'Yeola' },
      { value: 'sinnar', label: 'Sinnar' },
      { value: 'baglan', label: 'Baglan' }
    ],
    aurangabad: [
      { value: 'waluj', label: 'Waluj' },
      { value: 'paithan', label: 'Paithan' }
    ],
    nagpur: [
      { value: 'hingna', label: 'Hingna' },
      { value: 'kalmeshwar', label: 'Kalmeshwar' }
    ],
    kolhapur: [
      { value: 'ichalkaranji', label: 'Ichalkaranji' },
      { value: 'shirol', label: 'Shirol' }
    ],
    solapur: [
      { value: 'akkalkot', label: 'Akkalkot' },
      { value: 'pandharpur', label: 'Pandharpur' }
    ],
    ahmednagar: [
      { value: 'rahata', label: 'Rahata' },
      { value: 'shrirampur', label: 'Shrirampur' }
    ],

    // Karnataka
    bangalore: [
      { value: 'hebbal', label: 'Hebbal' },
      { value: 'whitefield', label: 'Whitefield' }
    ],
    mysore: [
      { value: 'nanjangud', label: 'Nanjangud' },
      { value: 'krs', label: 'KRS' }
    ],
    mangalore: [
      { value: 'surathkal', label: 'Surathkal' },
      { value: 'ullal', label: 'Ullal' }
    ],

    // Gujarat
    ahmedabad: [
      { value: 'maninagar', label: 'Maninagar' },
      { value: 'gandhinagar', label: 'Gandhinagar' }
    ],
    surat: [
      { value: 'varachha', label: 'Varachha' },
      { value: 'katargam', label: 'Katargam' }
    ],
    vadodara: [
      { value: 'fatehganj', label: 'Fatehganj' },
      { value: 'gotri', label: 'Gotri' }
    ],

    // Uttar Pradesh
    lucknow: [
      { value: 'gomtinagar', label: 'Gomti Nagar' },
      { value: 'alambagh', label: 'Alambagh' }
    ],
    kanpur: [
      { value: 'kidwai_nagar', label: 'Kidwai Nagar' },
      { value: 'govind_nagar', label: 'Govind Nagar' }
    ],
    varanasi: [
      { value: 'bhadohi', label: 'Bhadohi' },
      { value: 'ramnagar', label: 'Ramnagar' }
    ],
    agra: [
      { value: 'fatehabad', label: 'Fatehabad' },
      { value: 'kiraoli', label: 'Kiraoli' }
    ],

    // Rajasthan
    jaipur: [
      { value: 'amer', label: 'Amer' },
      { value: 'bassi', label: 'Bassi' }
    ],
    udaipur: [
      { value: 'fatehnagar', label: 'Fatehnagar' },
      { value: 'salumber', label: 'Salumber' }
    ],
    jodhpur: [
      { value: 'osian', label: 'Osian' },
      { value: 'bilara', label: 'Bilara' }
    ],

    // Punjab
    amritsar: [
      { value: 'majitha', label: 'Majitha' },
      { value: 'jandiala', label: 'Jandiala' }
    ],
    ludhiana: [
      { value: 'raikot', label: 'Raikot' },
      { value: 'samrala', label: 'Samrala' }
    ],
    patiala: [
      { value: 'nabha', label: 'Nabha' },
      { value: 'rajpura', label: 'Rajpura' }
    ],

    // Tamil Nadu
    chennai: [
      { value: 'adyar', label: 'Adyar' },
      { value: 'tambaram', label: 'Tambaram' }
    ],
    madurai: [
      { value: 'melur', label: 'Melur' },
      { value: 'thirumangalam', label: 'Thirumangalam' }
    ],
    coimbatore: [
      { value: 'pollachi', label: 'Pollachi' },
      { value: 'mettupalayam', label: 'Mettupalayam' }
    ],

    // Bihar
    patna: [
      { value: 'danapur', label: 'Danapur' },
      { value: 'fatuha', label: 'Fatuha' }
    ],
    gaya: [
      { value: 'tekari', label: 'Tekari' },
      { value: 'sherghati', label: 'Sherghati' }
    ],
    bhagalpur: [
      { value: 'sabour', label: 'Sabour' },
      { value: 'nathnagar', label: 'Nathnagar' }
    ]
  };

  // --- Crop / Source / Stage ---
  const cropTypes = [
    { value: 'wheat', label: 'Wheat (गहूं)' },
    { value: 'rice', label: 'Rice (धान)' },
    { value: 'cotton', label: 'Cotton (कपास)' },
    { value: 'sugarcane', label: 'Sugarcane (गन्ना)' },
    { value: 'soybean', label: 'Soybean (सोयाबीन)' },
    { value: 'onion', label: 'Onion (प्याज)' },
    { value: 'maize', label: 'Maize (मक्का)' },
    { value: 'tomato', label: 'Tomato (टमाटर)' }
  ];

  const waterSources = [
    { value: 'well', label: 'Well (कुआं)' },
    { value: 'canal', label: 'Canal (नहर)' },
    { value: 'drip', label: 'Drip Irrigation (ड्रिप)' },
    { value: 'sprinkler', label: 'Sprinkler (स्प्रिंकलर)' },
    { value: 'rainfed', label: 'Rainfed (वर्षा आधारित)' }
  ];

  const growthStages = [
    { value: 'sowing', label: 'Sowing (बुआई)' },
    { value: 'vegetative', label: 'Vegetative (वानस्पतिक)' },
    { value: 'flowering', label: 'Flowering (फूल आना)' },
    { value: 'harvesting', label: 'Harvesting (कटाई)' }
  ];

  // --- Watchers ---
  const watchedState = watch('state');
  const watchedDistrict = watch('district');

  useEffect(() => {
    if (watchedState !== selectedState) {
      setSelectedState(watchedState);
      setSelectedDistrict('');
    }
  }, [watchedState]);

  useEffect(() => {
    if (watchedDistrict !== selectedDistrict) {
      setSelectedDistrict(watchedDistrict);
    }
  }, [watchedDistrict]);

  // --- Load Farmers from backend ---
  useEffect(() => {
    fetch("http://localhost:5000/farmers")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setRegisteredFarmers(data);
      })
      .catch(err => console.error("Error loading farmers:", err));
  }, []);

  // --- Submit ---
  const onSubmit = async (data) => {
    setIsLoading(true);

    const payload = {
      name: data?.farmerName,
      mobile: data?.mobileNumber,
      state: stateDistrictMapping?.[data?.state]?.label,
      district: stateDistrictMapping?.[data?.state]?.districts.find(d => d?.value === data?.district)?.label,
      village: villageMapping?.[data?.district]?.find(v => v?.value === data?.village)?.label,
      crop: cropTypes?.find(c => c?.value === data?.cropType)?.label,
      waterSource: waterSources?.find(w => w?.value === data?.waterSource)?.label,
      growthStage: growthStages?.find(g => g?.value === data?.growthStage)?.label
    };

    try {
      const res = await fetch("http://localhost:5000/farmers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error("Failed to register farmer");
      const result = await res.json();

      const newFarmer = result?.farmer || result;
      setRegisteredFarmers(prev => [newFarmer, ...(Array.isArray(prev) ? prev : [])]);

      setShowSuccess(true);
      reset();
      setSelectedState('');
      setSelectedDistrict('');

      setTimeout(() => setShowSuccess(false), 5000);
    } catch (error) {
      console.error("Error registering farmer:", error);
      alert("❌ Failed to register farmer. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const stateOptions = Object.entries(stateDistrictMapping).map(([value, data]) => ({
    value,
    label: data?.label
  }));

  const districtOptions = selectedState ? stateDistrictMapping?.[selectedState]?.districts || [] : [];
  const villageOptions = selectedDistrict ? villageMapping?.[selectedDistrict] || [] : [];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <GlobalFilterBar onFiltersChange={() => {}} />
        
        <div className="p-4 md:p-6 space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-heading font-bold text-foreground">
                Farmer Registration
              </h1>
              <p className="text-muted-foreground font-body">
                Register new farmers for agricultural extension services
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm" iconName="Users">
                View All Farmers
              </Button>
            </div>
          </div>

          {/* Success Message */}
          {showSuccess && (
            <div className="bg-green-100 border border-green-300 text-green-700 rounded-lg p-4 flex items-center space-x-3">
              <Icon name="CheckCircle" size={20} className="text-green-600" />
              <div>
                <p className="font-medium">Registration Successful!</p>
                <p className="text-sm opacity-90">
                  Farmer has been registered successfully and will receive updates via SMS.
                </p>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setShowSuccess(false)}
                className="text-green-600 hover:bg-green-50"
              >
                <Icon name="X" size={16} />
              </Button>
            </div>
          )}

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Registration Form */}
            <div className="xl:col-span-2">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <Icon name="UserPlus" size={24} className="text-primary" />
                  <h2 className="text-xl font-heading font-semibold">Farmer Registration Form</h2>
                </div>
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Basic Info */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-foreground border-b border-border pb-2">
                      Basic Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Farmer's Name"
                        placeholder="Enter farmer's full name"
                        required
                        error={errors?.farmerName?.message}
                        {...register('farmerName', {
                          required: "Farmer's name is required",
                          minLength: { value: 2, message: "Name must be at least 2 characters" }
                        })}
                      />
                      <Input
                        label="Mobile Number"
                        type="tel"
                        placeholder="Enter 10-digit mobile number"
                        required
                        error={errors?.mobileNumber?.message}
                        {...register('mobileNumber', {
                          required: "Mobile number is required",
                          pattern: { value: /^[6-9]\d{9}$/, message: "Enter valid 10-digit mobile" }
                        })}
                      />
                    </div>
                  </div>

                  {/* Location Details */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-foreground border-b border-border pb-2">
                      Location Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Controller
                        name="state"
                        control={control}
                        rules={{ required: "Please select a state" }}
                        render={({ field }) => (
                          <Select
                            label="State"
                            placeholder="Select state"
                            required
                            options={stateOptions}
                            error={errors?.state?.message}
                            value={field.value}
                            onChange={field.onChange}
                          />
                        )}
                      />
                      <Controller
                        name="district"
                        control={control}
                        rules={{ required: "Please select a district" }}
                        render={({ field }) => (
                          <Select
                            label="District"
                            placeholder="Select district"
                            required
                            options={districtOptions}
                            disabled={!selectedState}
                            error={errors?.district?.message}
                            value={field.value}
                            onChange={field.onChange}
                          />
                        )}
                      />
                      <Controller
                        name="village"
                        control={control}
                        rules={{ required: "Please select a village" }}
                        render={({ field }) => (
                          <Select
                            label="Village"
                            placeholder="Select village"
                            required
                            options={villageOptions}
                            disabled={!selectedDistrict}
                            error={errors?.village?.message}
                            value={field.value}
                            onChange={field.onChange}
                          />
                        )}
                      />
                    </div>
                  </div>

                  {/* Agriculture Details */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-foreground border-b border-border pb-2">
                      Agricultural Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Controller
                        name="cropType"
                        control={control}
                        rules={{ required: "Please select a crop type" }}
                        render={({ field }) => (
                          <Select
                            label="Crop Type"
                            placeholder="Select crop type"
                            required
                            options={cropTypes}
                            error={errors?.cropType?.message}
                            value={field.value}
                            onChange={field.onChange}
                          />
                        )}
                      />
                      <Controller
                        name="waterSource"
                        control={control}
                        rules={{ required: "Please select a water source" }}
                        render={({ field }) => (
                          <Select
                            label="Water Source"
                            placeholder="Select water source"
                            required
                            options={waterSources}
                            error={errors?.waterSource?.message}
                            value={field.value}
                            onChange={field.onChange}
                          />
                        )}
                      />
                      <Controller
                        name="growthStage"
                        control={control}
                        rules={{ required: "Please select a growth stage" }}
                        render={({ field }) => (
                          <Select
                            label="Crop Growth Stage"
                            placeholder="Select growth stage"
                            required
                            options={growthStages}
                            error={errors?.growthStage?.message}
                            value={field.value}
                            onChange={field.onChange}
                          />
                        )}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-border">
                    <Button
                      type="submit"
                      loading={isLoading}
                      iconName="UserPlus"
                      className="w-full md:w-auto"
                      size="lg"
                    >
                      {isLoading ? 'Registering Farmer...' : 'Register Farmer'}
                    </Button>
                  </div>
                </form>
              </div>
            </div>

            {/* Recently Registered Farmers */}
            <div className="xl:col-span-1">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <Icon name="Users" size={20} className="text-secondary" />
                    <h3 className="text-lg font-heading font-semibold">Recently Registered</h3>
                  </div>
                  <div className="text-sm text-muted-foreground">Last 3 farmers</div>
                </div>
                <div className="space-y-4">
                  {Array.isArray(registeredFarmers) && registeredFarmers.length > 0 ? (
                    registeredFarmers.slice(0, 3).map((farmer, i) => (
                      <div key={i} className="bg-muted/30 rounded-lg p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-foreground text-sm">{farmer?.name}</h4>
                          <span className="text-xs text-muted-foreground">
                            {farmer?.registeredAt 
                              ? new Date(farmer.registeredAt.replace(" ", "T")).toLocaleDateString() 
                              : ""}
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground space-y-1">
                          <p>📱 {farmer?.mobile}</p>
                          <p>📍 {farmer?.village}, {farmer?.district}</p>
                          <p>🌾 {farmer?.crop} • {farmer?.growthStage}</p>
                          <p>💧 {farmer?.waterSource}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Icon name="Users" size={48} className="mx-auto mb-3 opacity-50" />
                      <p>No farmers registered yet</p>
                      <p className="text-sm">Start by registering your first farmer!</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FarmerRegistration;
