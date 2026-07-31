import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';
import { FiSave, FiX, FiUpload } from 'react-icons/fi';
import './CreateEvent.css';

export default function CreateEvent() {
  const navigate = useNavigate();
  const [bannerPreview, setBannerPreview] = useState(null);
  const [bannerFile, setBannerFile] = useState(null);
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      status: 'draft',
      visibility: 'public',
      timezone: 'UTC',
    },
  });

  const eventName = watch('name');

  useEffect(() => {
    if (eventName) {
      const generatedSlug = eventName
        .toLowerCase()
        .replace(/[^a-z0-9 -]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
      setValue('slug', generatedSlug, { shouldValidate: true });
    }
  }, [eventName, setValue]);

  const handleBannerChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be under 5MB');
        return;
      }
      setBannerFile(file);
      setBannerPreview(URL.createObjectURL(file));
      toast.success('Banner attached!');
    }
  };

const onSubmit = async (data) => {
    setIsSubmittingForm(true);
    try {
      const ticketTypes = ['VIP', 'Regular', 'Student', 'Free'].map((type) => ({
        name: type,
        price: Number(data[`ticket_${type}_price`] || 0),
        quantity: Number(data[`ticket_${type}_qty`] || 0),
      })).filter(ticket => ticket.quantity > 0 || ticket.price > 0 || ticket.name === 'Regular');

      const formData = new FormData();
      
      // Map form 'name' to backend 'title' requirement
      if (data.name) {
        formData.append('title', data.name);
      }

      Object.keys(data).forEach((key) => {
        if (!key.startsWith('ticket_') && key !== 'name') {
          formData.append(key, data[key]);
        }
      });

      formData.append('tickets', JSON.stringify(ticketTypes));
      if (bannerFile) {
        formData.append('banner', bannerFile);
      }

      const response = await axios.post('http://localhost:5000/api/events/create', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data.success) {
        toast.success('Event created and saved to MongoDB successfully!');
        // navigate('/events'); <-- Ye line hata di hai taake user usi page par rahe
      } else {
        toast.error(response.data.message || 'Failed to create event.');
      }

    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to create event. Please check server connection.');
    } finally {
      setIsSubmittingForm(false);
    }
  };

  return (
    <div className="ce-page-container">
      <div className="ce-wrapper">
        <div className="ce-page-header">
          <div>
            <div className="ce-breadcrumb">Dashboard &gt; Events &gt; Create Event</div>
            <h1 className="ce-title">Create Event</h1>
            <p className="ce-subtitle">Fill in the details to create a new event</p>
          </div>
          <Link to="/events" className="ce-cancel-top-btn">
            <FiX size={16} /> Cancel
          </Link>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="ce-main-grid">
            <div className="ce-left-col">
              
              <div className="ce-card">
                <div className="ce-card-header">General Information</div>
                <div className="ce-card-body ce-space-y">
                  <div className="ce-form-group">
                    <label>Event Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Global Tech Summit 2026"
                      {...register('name', { required: 'Event name is required' })}
                    />
                    {errors.name && <span className="ce-error">{errors.name.message}</span>}
                  </div>

                  <div className="ce-form-group">
                    <label>Slug</label>
                    <input type="text" placeholder="global-tech-summit-2026" {...register('slug')} />
                  </div>

                  <div className="ce-form-group">
                    <label>Description</label>
                    <textarea rows={4} placeholder="Detailed description of the event..." {...register('description')} />
                  </div>

                  <div className="ce-form-group">
                    <label>Short Description</label>
                    <textarea rows={2} placeholder="Brief summary for previews..." {...register('shortDescription')} />
                  </div>

                  <div className="ce-grid-2">
                    <div className="ce-form-group">
                      <label>Category</label>
                      <select {...register('category')}>
                        <option value="">Select Category</option>
                        <option value="technology">Technology</option>
                        <option value="healthcare">Healthcare</option>
                        <option value="design">Design</option>
                        <option value="finance">Finance</option>
                        <option value="education">Education</option>
                      </select>
                    </div>
                    <div className="ce-form-group">
                      <label>Tags</label>
                      <input type="text" placeholder="tech, ai, summit (comma separated)" {...register('tags')} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="ce-card">
                <div className="ce-card-header">Venue & Location</div>
                <div className="ce-card-body ce-space-y">
                  <div className="ce-form-group">
                    <label>Venue Name *</label>
                    <input
                      type="text"
                      placeholder="Dubai World Trade Centre"
                      {...register('venue', { required: 'Venue name is required' })}
                    />
                    {errors.venue && <span className="ce-error">{errors.venue.message}</span>}
                  </div>

                  <div className="ce-form-group">
                    <label>Address</label>
                    <input type="text" placeholder="Sheikh Zayed Road, Dubai" {...register('address')} />
                  </div>

                  <div className="ce-grid-2">
                    <div className="ce-form-group">
                      <label>Country</label>
                      <input type="text" placeholder="UAE" {...register('country')} />
                    </div>
                    <div className="ce-form-group">
                      <label>City</label>
                      <input type="text" placeholder="Dubai" {...register('city')} />
                    </div>
                  </div>

                  <div className="ce-form-group">
                    <label>Google Maps URL</label>
                    <input type="text" placeholder="https://maps.google.com/..." {...register('mapUrl')} />
                  </div>
                </div>
              </div>

              <div className="ce-card">
                <div className="ce-card-header">Schedule</div>
                <div className="ce-card-body ce-space-y">
                  <div className="ce-grid-2">
                    <div className="ce-form-group">
                      <label>Start Date *</label>
                      <input type="date" {...register('startDate', { required: 'Start date is required' })} />
                      {errors.startDate && <span className="ce-error">{errors.startDate.message}</span>}
                    </div>
                    <div className="ce-form-group">
                      <label>End Date *</label>
                      <input type="date" {...register('endDate', { required: 'End date is required' })} />
                      {errors.endDate && <span className="ce-error">{errors.endDate.message}</span>}
                    </div>
                  </div>

                  <div className="ce-grid-2">
                    <div className="ce-form-group">
                      <label>Registration Deadline</label>
                      <input type="date" {...register('regDeadline')} />
                    </div>
                    <div className="ce-form-group">
                      <label>Timezone</label>
                      <select {...register('timezone')}>
                        <option value="UTC">UTC</option>
                        <option value="Asia/Dubai">Asia/Dubai (GMT+4)</option>
                        <option value="Europe/London">Europe/London (GMT+1)</option>
                        <option value="America/New_York">America/New_York (GMT-4)</option>
                        <option value="Asia/Singapore">Asia/Singapore (GMT+8)</option>
                      </select>
                    </div>
                  </div>

                  <div className="ce-form-group">
                    <label>Maximum Capacity</label>
                    <input type="number" placeholder="5000" {...register('capacity')} />
                  </div>
                </div>
              </div>

              <div className="ce-card">
                <div className="ce-card-header">Ticket Types & Pricing</div>
                <div className="ce-card-body ce-space-y">
                  {['VIP', 'Regular', 'Student', 'Free'].map((type) => (
                    <div key={type} className="ce-ticket-row">
                      <div className="ce-ticket-type-label">
                        <label>Ticket Type</label>
                        <span className="ce-ticket-name">{type}</span>
                      </div>
                      <div className="ce-form-group mb-0">
                        <label>Price ($)</label>
                        <input type="number" placeholder={type === 'Free' ? '0' : '99'} {...register(`ticket_${type}_price`)} />
                      </div>
                      <div className="ce-form-group mb-0">
                        <label>Quantity</label>
                        <input type="number" placeholder="500" {...register(`ticket_${type}_qty`)} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="ce-card">
                <div className="ce-card-header">SEO Settings</div>
                <div className="ce-card-body ce-space-y">
                  <div className="ce-form-group">
                    <label>Meta Title</label>
                    <input type="text" placeholder="Event page title for search engines" {...register('metaTitle')} />
                  </div>
                  <div className="ce-form-group">
                    <label>Meta Description</label>
                    <textarea rows={2} placeholder="Brief description for search results..." {...register('metaDescription')} />
                  </div>
                  <div className="ce-form-group">
                    <label>Keywords</label>
                    <input type="text" placeholder="summit, tech, exhibition, 2026" {...register('metaKeywords')} />
                  </div>
                </div>
              </div>

            </div>

            <div className="ce-right-col">
              
              <div className="ce-card">
                <div className="ce-card-header">Publish Settings</div>
                <div className="ce-card-body ce-space-y">
                  <div className="ce-form-group">
                    <label>Status</label>
                    <select {...register('status')}>
                      <option value="draft">Draft</option>
                      <option value="upcoming">Upcoming</option>
                      <option value="published">Published</option>
                      <option value="active">Active</option>
                    </select>
                  </div>
                  <div className="ce-form-group">
                    <label>Visibility</label>
                    <select {...register('visibility')}>
                      <option value="public">Public</option>
                      <option value="private">Private</option>
                      <option value="featured">Featured</option>
                    </select>
                  </div>
                  <div className="ce-action-buttons">
                    <button type="submit" disabled={isSubmittingForm} className="ce-btn-primary">
                      <FiSave size={15} /> {isSubmittingForm ? 'Publishing...' : 'Publish'}
                    </button>
                    <button 
                      type="button" 
                      className="ce-btn-secondary" 
                      onClick={() => {
                        setValue('status', 'draft');
                        handleSubmit(onSubmit)();
                      }}
                    >
                      Draft
                    </button>
                  </div>
                </div>
              </div>

              <div className="ce-card">
                <div className="ce-card-header">Organizer</div>
                <div className="ce-card-body ce-space-y">
                  <div className="ce-form-group">
                    <label>Organizer Name</label>
                    <input type="text" placeholder="TechEvents Inc." {...register('organizer')} />
                  </div>
                  <div className="ce-form-group">
                    <label>Organizer Email</label>
                    <input type="email" placeholder="info@techevents.com" {...register('organizerEmail')} />
                  </div>
                  <div className="ce-form-group">
                    <label>Organizer Phone</label>
                    <input type="text" placeholder="+1-800-TECH" {...register('organizerPhone')} />
                  </div>
                  <div className="ce-form-group">
                    <label>Organizer Website</label>
                    <input type="text" placeholder="https://techevents.com" {...register('organizerWebsite')} />
                  </div>
                </div>
              </div>

              <div className="ce-card">
                <div className="ce-card-header">Event Media</div>
                <div className="ce-card-body ce-space-y">
                  <div className="ce-form-group">
                    <label>Event Banner</label>
                    <label className="ce-upload-box">
                      <input type="file" accept="image/*" className="ce-hidden-input" onChange={handleBannerChange} />
                      {bannerPreview ? (
                        <div className="ce-banner-preview-wrap">
                          <img src={bannerPreview} alt="Banner Preview" />
                          <div className="ce-banner-overlay"><FiUpload /> Change Image</div>
                        </div>
                      ) : (
                        <>
                          <FiUpload className="ce-upload-icon" size={24} />
                          <p className="ce-upload-text">Click to upload or drag & drop</p>
                          <p className="ce-upload-subtext">PNG, JPG up to 5MB</p>
                        </>
                      )}
                    </label>
                  </div>
                  <div className="ce-form-group">
                    <label>Promo Video URL</label>
                    <input type="text" placeholder="https://youtube.com/..." {...register('promoVideo')} />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </form>
      </div>
    </div>
  );
}