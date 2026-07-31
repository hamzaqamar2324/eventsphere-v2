import { useState, useEffect } from 'react';
import { FiSave, FiServer, FiShield, FiMail, FiCreditCard, FiBell, FiGlobe, FiLock } from 'react-icons/fi';
import { Card, CardHeader, CardBody, PageHeader, Breadcrumb, Button } from '@/components/ui';
import { Input, Select, Textarea, Toggle } from '@/components/ui';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import axios from 'axios';

const settingsSections = [
  { id: 'general', label: 'General', icon: FiGlobe },
  { id: 'email', label: 'Email', icon: FiMail },
  { id: 'payment', label: 'Payment', icon: FiCreditCard },
  { id: 'notifications', label: 'Notifications', icon: FiBell },
  { id: 'security', label: 'Security & Password', icon: FiShield },
  { id: 'system', label: 'System', icon: FiServer },
];

export default function Settings() {
  const [section, setSection] = useState('general');
  const [loading, setLoading] = useState(false);
  const [passLoading, setPassLoading] = useState(false);
  const [notifs, setNotifs] = useState({ email: true, sms: false, push: true, browser: true, whatsapp: false });
  const [passData, setPassData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  
  const { register, handleSubmit, reset } = useForm();

  // Backend se initial settings load karna
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get('http://localhost:5000/api/settings', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.data) {
          reset(res.data);
          if (res.data.notifications) setNotifs(res.data.notifications);
        }
      } catch (error) {
        console.error("Failed to load settings", error);
      }
    };
    fetchSettings();
  }, [reset]);

  // Saari settings save karne ka function
  const onSave = async (data) => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const payload = { ...data, notifications: notifs };
      
      await axios.put('http://localhost:5000/api/settings', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success('Settings updated successfully!');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  // Dedicated Password Update Function with Debugging & Token handling
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    if (!passData.currentPassword) {
      toast.error("Please enter your current password.");
      return;
    }
    if (!passData.newPassword) {
      toast.error("Please enter a new password.");
      return;
    }
    if (passData.newPassword !== passData.confirmPassword) {
      toast.error("New passwords do not match!");
      return;
    }
    if (passData.newPassword.length < 8) {
      toast.error("Password must be at least 8 characters long.");
      return;
    }

    try {
      setPassLoading(true);

      // LocalStorage se token get karna
      const token = localStorage.getItem("token");
      console.log("Token sent to Backend:", token); // Inspect element console check karne ke liye

      if (!token) {
        toast.error("Unauthorized: No token found. Please logout & login again.");
        return;
      }

      const res = await axios.put(
        'http://localhost:5000/api/users/change-password',
        { 
          currentPassword: passData.currentPassword, 
          newPassword: passData.newPassword 
        },
        { 
          headers: { 
            'Authorization': `Bearer ${token}` 
          } 
        }
      );

      toast.success(res.data?.message || "Password updated successfully!");
      setPassData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      console.error("Password Update Error:", error);
      toast.error(error.response?.data?.error || "Failed to update password");
    } finally {
      setPassLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Settings"
        subtitle="Configure platform preferences, integrations, and security"
        breadcrumb={<Breadcrumb items={[{ label: 'Dashboard', to: '/' }, { label: 'Settings' }]} />}
        actions={
          section !== 'security' && section !== 'system' && (
            <Button type="button" onClick={handleSubmit(onSave)} disabled={loading}>
              <FiSave size={15} /> {loading ? 'Saving...' : 'Save Changes'}
            </Button>
          )
        }
      />

      <div className="flex flex-col lg:flex-row gap-5">
        {/* Sidebar nav */}
        <div className="lg:w-52 shrink-0">
          <nav className="card p-2 space-y-0.5 bg-navy-bg rounded-xl border border-white/5">
            {settingsSections.map(s => (
              <button
                type="button"
                key={s.id}
                onClick={() => setSection(s.id)}
                className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm transition ${
                  section === s.id
                    ? 'bg-accent/10 text-accent font-semibold'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <s.icon size={16} />
                {s.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 space-y-5">
          {section === 'general' && (
            <Card>
              <CardHeader title="General Settings" subtitle="Platform name, branding, and localization" />
              <CardBody className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Platform Name" {...register('platformName')} />
                  <Input label="Tagline" {...register('tagline')} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Contact Email" {...register('email')} />
                  <Input label="Phone" {...register('phone')} />
                </div>
                <Textarea label="Address" rows={2} {...register('address')} />
                <div className="grid grid-cols-3 gap-4">
                  <Select label="Timezone" options={[
                    { value: 'UTC', label: 'UTC' },
                    { value: 'Asia/Dubai', label: 'Asia/Dubai' },
                    { value: 'Europe/London', label: 'Europe/London' },
                    { value: 'America/New_York', label: 'America/New_York' },
                  ]} {...register('timezone')} />
                  <Select label="Currency" options={[
                    { value: 'USD', label: 'USD – US Dollar' },
                    { value: 'EUR', label: 'EUR – Euro' },
                    { value: 'AED', label: 'AED – UAE Dirham' },
                    { value: 'GBP', label: 'GBP – British Pound' },
                  ]} {...register('currency')} />
                  <Select label="Language" options={[
                    { value: 'en', label: 'English' },
                    { value: 'ar', label: 'Arabic' },
                    { value: 'fr', label: 'French' },
                  ]} {...register('language')} />
                </div>
              </CardBody>
            </Card>
          )}

          {section === 'email' && (
            <Card>
              <CardHeader title="Email Settings" subtitle="SMTP configuration and templates" />
              <CardBody className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input label="SMTP Host" {...register('smtpHost')} />
                  <Input label="SMTP Port" {...register('smtpPort')} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="SMTP Username" {...register('smtpUser')} />
                  <Input label="SMTP Password" type="password" {...register('smtpPass')} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Sender Name" {...register('senderName')} />
                  <Input label="Sender Email" {...register('senderEmail')} />
                </div>
                <Select label="Encryption" options={[
                  { value: 'tls', label: 'TLS' },
                  { value: 'ssl', label: 'SSL' },
                  { value: 'none', label: 'None' },
                ]} {...register('encryption')} />
              </CardBody>
            </Card>
          )}

          {section === 'payment' && (
            <Card>
              <CardHeader title="Payment Gateways" subtitle="Configure payment processors and tax rates" />
              <CardBody className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Stripe API Key" {...register('stripe_key')} />
                  <Input label="Stripe Secret Key" type="password" {...register('stripe_secret')} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Tax Rate (%)" type="number" {...register('taxRate')} />
                  <Select label="Invoice Style" options={[
                    { value: 'standard', label: 'Standard' },
                    { value: 'detailed', label: 'Detailed' },
                  ]} {...register('invoiceStyle')} />
                </div>
              </CardBody>
            </Card>
          )}

          {section === 'notifications' && (
            <Card>
              <CardHeader title="Notification Settings" subtitle="Control how notifications are delivered" />
              <CardBody className="space-y-4">
                {[
                  { key: 'email', label: 'Email Notifications', desc: 'Receive notifications via email' },
                  { key: 'sms', label: 'SMS Notifications', desc: 'Receive notifications via SMS' },
                  { key: 'push', label: 'Push Notifications', desc: 'Browser & mobile push alerts' },
                  { key: 'browser', label: 'Browser Notifications', desc: 'In-browser popup notifications' },
                  { key: 'whatsapp', label: 'WhatsApp Notifications', desc: 'Receive alerts on WhatsApp' },
                ].map(n => (
                  <div key={n.key} className="flex items-center justify-between p-3 bg-navy-bg rounded-xl border border-white/5">
                    <div>
                      <p className="text-sm text-white">{n.label}</p>
                      <p className="text-xs text-gray-500">{n.desc}</p>
                    </div>
                    <Toggle
                      checked={notifs[n.key]}
                      onChange={(v) => setNotifs(prev => ({ ...prev, [n.key]: v }))}
                    />
                  </div>
                ))}
              </CardBody>
            </Card>
          )}

          {section === 'security' && (
            <div className="space-y-5">
              {/* Security Preferences Card */}
              <Card>
                <CardHeader title="Security Settings" subtitle="Authentication and access control policies" />
                <CardBody className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Session Timeout (min)" type="number" {...register('sessionTimeout')} />
                    <Input label="Max Login Attempts" type="number" {...register('loginAttempts')} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Min Password Length" type="number" {...register('passMin')} />
                    <Input label="JWT Expiry (days)" type="number" {...register('jwtExpiry')} />
                  </div>
                </CardBody>
              </Card>

              {/* Dedicated Password Change Form */}
              <Card>
                <CardHeader title="Change Password" subtitle="Update your account password securely" />
                <CardBody>
                  <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-xl">
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-gray-300">Current Password</label>
                      <input 
                        type="password" 
                        placeholder="••••••••"
                        className="w-full px-3 py-2 bg-navy-900 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-accent"
                        value={passData.currentPassword}
                        onChange={(e) => setPassData({ ...passData, currentPassword: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-sm font-medium text-gray-300">New Password</label>
                      <input 
                        type="password" 
                        placeholder="••••••••"
                        className="w-full px-3 py-2 bg-navy-900 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-accent"
                        value={passData.newPassword}
                        onChange={(e) => setPassData({ ...passData, newPassword: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-sm font-medium text-gray-300">Confirm New Password</label>
                      <input 
                        type="password" 
                        placeholder="••••••••"
                        className="w-full px-3 py-2 bg-navy-900 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-accent"
                        value={passData.confirmPassword}
                        onChange={(e) => setPassData({ ...passData, confirmPassword: e.target.value })}
                        required
                      />
                    </div>

                    <Button type="submit" variant="secondary" disabled={passLoading}>
                      <FiLock size={15} /> {passLoading ? 'Updating...' : 'Update Password'}
                    </Button>
                  </form>
                </CardBody>
              </Card>
            </div>
          )}

          {section === 'system' && (
            <Card>
              <CardHeader title="System Status" subtitle="Server health and resource usage metrics" />
              <CardBody>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { label: 'CPU Usage', val: 24, unit: '%', color: 'bg-accent' },
                    { label: 'Memory', val: 62, unit: '%', color: 'bg-orange-400' },
                    { label: 'Storage', val: 38, unit: '%', color: 'bg-emerald-400' },
                    { label: 'Uptime', val: 99.98, unit: '%', color: 'bg-emerald-400', noBar: true },
                    { label: 'DB Status', val: 'Online', color: 'bg-emerald-400', noBar: true },
                    { label: 'API Health', val: 'Healthy', color: 'bg-emerald-400', noBar: true },
                  ].map(s => (
                    <div key={s.label} className="bg-navy-bg rounded-xl border border-white/5 p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <FiServer size={14} className="text-gray-500" />
                        <span className="text-xs text-gray-500">{s.label}</span>
                      </div>
                      <p className="text-lg font-bold text-white">{s.val}{s.unit}</p>
                      {!s.noBar && (
                        <div className="h-1.5 bg-navy-50 rounded-full mt-2">
                          <div className={`h-full rounded-full ${s.color}`} style={{ width: `${s.val}%` }} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}