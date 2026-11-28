import { useState } from 'react'
import './App.css'

const majors = [
  'Computer Engineering',
  'Software Engineering',
  'Artificial Intelligence',
  'Cyber Security',
  'Information Technology',
  'Business Administration'
]

function App() {
  const [form, setForm] = useState({
    name: '',
    studentId: '',
    major: '',
    year: '',
    bio: '',
    photo: ''
  })

  const [skills, setSkills] = useState([])
  const [skillInput, setSkillInput] = useState('')
  const [errors, setErrors] = useState({})
  const [profile, setProfile] = useState(null)

  const update = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handlePhoto = (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setErrors(prev => ({ ...prev, photo: 'Please select an image file.' }))
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors(prev => ({ ...prev, photo: 'Image must be smaller than 5 MB.' }))
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setForm(prev => ({ ...prev, photo: reader.result }))
      setErrors(prev => ({ ...prev, photo: '' }))
    }
    reader.readAsDataURL(file)
  }

  const addSkill = (e) => {
    e.preventDefault()
    const skill = skillInput.trim()
    if (skill && !skills.some(item => item.toLowerCase() === skill.toLowerCase())) {
      setSkills(prev => [...prev, skill])
    }
    setSkillInput('')
  }

  const removeSkill = (skillToRemove) => {
    setSkills(prev => prev.filter(skill => skill !== skillToRemove))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newErrors = {}

    if (!form.name.trim()) newErrors.name = 'Student name is required.'
    if (!/^\d{10}$/.test(form.studentId)) {
      newErrors.studentId = 'Student ID must contain exactly 10 digits.'
    }
    if (!form.major) newErrors.major = 'Please select your major.'
    if (!form.year) newErrors.year = 'Please select your year.'
    if (!form.bio.trim()) newErrors.bio = 'Please enter your bio.'
    if (form.bio.length >= 200) newErrors.bio = 'Bio must be under 200 characters.'
    if (!form.photo) newErrors.photo = 'Please upload a profile photo.'

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setProfile({ ...form, skills: [...skills] })
    } else {
      setProfile(null)
    }
  }

  const resetForm = () => {
    setForm({ name: '', studentId: '', major: '', year: '', bio: '', photo: '' })
    setSkills([])
    setSkillInput('')
    setErrors({})
    setProfile(null)
  }

  return (
    <main className="app">
      <header className="hero">
        <div className="hero-icon">✦</div>
        <span className="eyebrow">STUDENT MANAGEMENT SYSTEM</span>
        <h1>Build Your <span>Profile.</span></h1>
        <p>Create your student profile and showcase your academic journey.</p>
      </header>

      <div className="layout">
        <section className="form-card">
          <div className="section-heading">
            <div>
              <span className="step">01 — PROFILE DETAILS</span>
              <h2>Personal Information</h2>
            </div>
            <span className="required-note">* Required fields</span>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="photo-section">
              <div className="avatar">
                {form.photo
                  ? <img src={form.photo} alt="Profile preview" />
                  : <span>👤</span>}
              </div>
              <div className="photo-info">
                <strong>Profile Photograph *</strong>
                <p>Upload a JPG, PNG or other image (max 5 MB)</p>
                <label className="upload-btn">
                  <span>↑ Choose Photo</span>
                  <input type="file" accept="image/*" onChange={handlePhoto} />
                </label>
                {errors.photo && <small className="error">{errors.photo}</small>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="name">Student Name <span>*</span></label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Enter your full name"
              />
              {errors.name && <small className="error">{errors.name}</small>}
            </div>

            <div className="field">
              <label htmlFor="studentId">Student ID <span>*</span></label>
              <input
                id="studentId"
                name="studentId"
                type="text"
                inputMode="numeric"
                maxLength={10}
                value={form.studentId}
                onChange={e => {
                  const value = e.target.value.replace(/\D/g, '').slice(0, 10)
                  setForm(prev => ({ ...prev, studentId: value }))
                  setErrors(prev => ({ ...prev, studentId: '' }))
                }}
                placeholder="Enter your 10-digit student ID"
              />
              {errors.studentId && <small className="error">{errors.studentId}</small>}
            </div>

            <div className="field">
              <label htmlFor="major">Major <span>*</span></label>
              <select id="major" name="major" value={form.major} onChange={update}>
                <option value="">Select your major</option>
                {majors.map(major => <option key={major} value={major}>{major}</option>)}
              </select>
              {errors.major && <small className="error">{errors.major}</small>}
            </div>

            <div className="field">
              <label>Academic Year <span>*</span></label>
              <div className="year-options">
                {[1, 2, 3, 4].map(year => (
                  <label key={year} className={`year-option ${form.year === String(year) ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="year"
                      value={year}
                      checked={form.year === String(year)}
                      onChange={update}
                    />
                    <span>Year {year}</span>
                  </label>
                ))}
              </div>
              {errors.year && <small className="error">{errors.year}</small>}
            </div>

            <div className="field">
              <div className="label-row">
                <label htmlFor="bio">About Me <span>*</span></label>
                <span className={form.bio.length >= 180 ? 'count danger' : 'count'}>
                  {form.bio.length} / 200
                </span>
              </div>
              <textarea
                id="bio"
                name="bio"
                value={form.bio}
                onChange={e => {
                  setForm(prev => ({ ...prev, bio: e.target.value.slice(0, 200) }))
                  setErrors(prev => ({ ...prev, bio: '' }))
                }}
                maxLength={200}
                placeholder="Write a little about yourself, your interests and goals..."
                rows={4}
              />
              {errors.bio && <small className="error">{errors.bio}</small>}
            </div>

            <div className="field">
              <label htmlFor="skills">Skills <span className="optional">(Optional)</span></label>
              <div className="skill-input">
                <input
                  id="skills"
                  value={skillInput}
                  onChange={e => setSkillInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') addSkill(e)
                  }}
                  placeholder="Type a skill and press Enter"
                />
                <button type="button" onClick={addSkill}>Add</button>
              </div>
              <div className="tags">
                {skills.map(skill => (
                  <span className="tag" key={skill}>
                    {skill}
                    <button type="button" onClick={() => removeSkill(skill)} aria-label={`Remove ${skill}`}>×</button>
                  </span>
                ))}
              </div>
            </div>

            <div className="actions">
              <button type="button" className="reset-btn" onClick={resetForm}>Reset Form</button>
              <button type="submit" className="submit-btn">Create My Profile <span>→</span></button>
            </div>
          </form>
        </section>

        <aside className="preview-column">
          <div className="preview-heading">
            <span className="step">02 — LIVE PREVIEW</span>
            <h2>Profile Preview</h2>
            <p>Your completed profile will appear here.</p>
          </div>

          {profile ? (
            <article className="profile-card">
              <div className="profile-cover">
                <span>STUDENT PROFILE</span>
                <span className="verified">✓ Verified</span>
              </div>
              <img className="profile-photo" src={profile.photo} alt={profile.name} />
              <div className="profile-content">
                <span className="profile-label">STUDENT</span>
                <h3>{profile.name}</h3>
                <p className="profile-id">ID: {profile.studentId} · Year {profile.year}</p>
                <div className="major-badge">{profile.major}</div>
                <div className="profile-bio">
                  <strong>ABOUT ME</strong>
                  <p>{profile.bio}</p>
                  <span>{profile.bio.length} / 200 characters</span>
                </div>
                {profile.skills.length > 0 && (
                  <div className="profile-skills">
                    <strong>SKILLS</strong>
                    <div className="tags">
                      {profile.skills.map(skill => <span className="tag" key={skill}>{skill}</span>)}
                    </div>
                  </div>
                )}
                <div className="profile-footer">✦ Student Profile · Created Successfully</div>
              </div>
            </article>
          ) : (
            <div className="empty-preview">
              <div className="empty-icon">▧</div>
              <h3>Your profile awaits</h3>
              <p>Fill in the required information and select “Create My Profile” to see your finished student card.</p>
              <div className="preview-lines"><i /><i /><i /></div>
            </div>
          )}

          {profile && (
            <div className="success-message">
              <span>✓</span> Profile created successfully!
            </div>
          )}
        </aside>
      </div>

      <footer>WEB PROGRAMMING · WEEK 13 · REACT FORMS & CONTROLLED COMPONENTS</footer>
    </main>
  )
}

export default App
