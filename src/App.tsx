import { useMemo, useState, type FormEvent } from 'react';
import {
  LayoutDashboard, Users, BookOpen, ClipboardList, CalendarDays,
  Megaphone, GraduationCap, FileBarChart, Settings, Search,
  Bell, Menu, X, ChevronDown, ChevronRight, Plus, Download,
  ArrowUpRight, MoreHorizontal, Clock, CheckCircle2,
  UserRound, TrendingUp, LogOut, Eye,
  Filter, Printer, Building2, Mail, Activity,
  CalendarCheck, FileText, Sparkles
} from 'lucide-react';
import './App.css';

type Section =
  | 'Dashboard' | 'Students' | 'Programmes' | 'Courses'
  | 'Examinations' | 'Timetables' | 'Staff'
  | 'Announcements' | 'Reports' | 'Settings';

type Session = 'admin' | 'student' | null;

const navigation = [
  { name: 'Dashboard' as Section, icon: LayoutDashboard, group: 'MAIN' },
  { name: 'Students' as Section, icon: Users, group: 'ACADEMICS' },
  { name: 'Programmes' as Section, icon: GraduationCap, group: 'ACADEMICS' },
  { name: 'Courses' as Section, icon: BookOpen, group: 'ACADEMICS' },
  { name: 'Examinations' as Section, icon: ClipboardList, group: 'ACADEMICS' },
  { name: 'Timetables' as Section, icon: CalendarDays, group: 'ACADEMICS' },
  { name: 'Staff' as Section, icon: UserRound, group: 'INSTITUTION' },
  { name: 'Announcements' as Section, icon: Megaphone, group: 'INSTITUTION' },
  { name: 'Reports' as Section, icon: FileBarChart, group: 'INSTITUTION' },
  { name: 'Settings' as Section, icon: Settings, group: 'SYSTEM' },
];

const initialStudents = [
  { id: 'CPD/2026/001', name: 'Amara Banda', programme: 'Nursing', year: 'Year 2', status: 'Active', email: 'amara@example.com' },
  { id: 'CPD/2026/002', name: 'Daniel Phiri', programme: 'Primary Education', year: 'Year 1', status: 'Active', email: 'daniel@example.com' },
  { id: 'CPD/2026/003', name: 'Grace Mwansa', programme: 'Midwifery', year: 'Year 3', status: 'Active', email: 'grace@example.com' },
  { id: 'CPD/2026/004', name: 'Peter Zulu', programme: 'Information Technology', year: 'Year 2', status: 'Pending', email: 'peter@example.com' },
  { id: 'CPD/2026/005', name: 'Ruth Tembo', programme: 'Business Studies', year: 'Year 1', status: 'Active', email: 'ruth@example.com' },
  { id: 'CPD/2026/006', name: 'Michael Chanda', programme: 'Nursing', year: 'Year 3', status: 'Active', email: 'michael@example.com' },
];

const activities = [
  { icon: UserRound, color: 'teal', title: 'New student registered', detail: 'Amara Banda · Nursing', time: '10 minutes ago' },
  { icon: ClipboardList, color: 'blue', title: 'Examination results published', detail: 'Semester 1 · 2026', time: '35 minutes ago' },
  { icon: Megaphone, color: 'gold', title: 'New announcement posted', detail: 'Academic calendar update', time: '1 hour ago' },
  { icon: CalendarCheck, color: 'purple', title: 'Timetable updated', detail: 'Year 2 · Nursing', time: 'Yesterday' },
];

const results = [
  { course: 'Human Anatomy', code: 'NUR 201', students: 86, date: '20 Nov 2026', status: 'Published' },
  { course: 'Educational Psychology', code: 'EDU 102', students: 64, date: '19 Nov 2026', status: 'Published' },
  { course: 'Community Health', code: 'NUR 305', students: 72, date: '18 Nov 2026', status: 'Pending' },
  { course: 'Introduction to ICT', code: 'ICT 101', students: 58, date: '17 Nov 2026', status: 'Published' },
];

const programmeData = [
  { name: 'Nursing', code: 'NUR', students: 320, duration: '3 Years', status: 'Active' },
  { name: 'Primary Education', code: 'EDU', students: 245, duration: '3 Years', status: 'Active' },
  { name: 'Midwifery', code: 'MID', students: 180, duration: '3 Years', status: 'Active' },
  { name: 'Information Technology', code: 'ICT', students: 150, duration: '2 Years', status: 'Active' },
  { name: 'Business Studies', code: 'BUS', students: 210, duration: '2 Years', status: 'Active' },
];

const staffData = [
  { name: 'Dr. Evelyn Phiri', role: 'Principal', department: 'Administration', email: 'e.phiri@example.com' },
  { name: 'Mr. James Banda', role: 'Senior Lecturer', department: 'Nursing', email: 'j.banda@example.com' },
  { name: 'Mrs. Linda Zulu', role: 'Lecturer', department: 'Education', email: 'l.zulu@example.com' },
  { name: 'Mr. Peter Mwila', role: 'Administrator', department: 'Registry', email: 'p.mwila@example.com' },
];

function App() {
  const [session, setSession] = useState<Session>(null);
  const [loginRole, setLoginRole] = useState<'admin' | 'student'>('admin');
  const [loginId, setLoginId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [active, setActive] = useState<Section>('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [students, setStudents] = useState(initialStudents);
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [studentProgramme, setStudentProgramme] = useState('Nursing');
  const [toast, setToast] = useState('');

  const filteredStudents = useMemo(() => students.filter(student =>
    `${student.name} ${student.id} ${student.programme}`
      .toLowerCase().includes(search.toLowerCase())
  ), [students, search]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2800);
  };

  const handleLogin = (event: FormEvent) => {
    event.preventDefault();
    setLoginError('');

    if (
      loginRole === 'admin' &&
      loginId.trim() === 'admin' &&
      loginPassword === 'admin123'
    ) {
      setSession('admin');
      setActive('Dashboard');
      setLoginId('');
      setLoginPassword('');
      return;
    }

    if (
      loginRole === 'student' &&
      loginId.trim().toUpperCase() === 'CPD/2026/001' &&
      loginPassword === 'student123'
    ) {
      setSession('student');
      setLoginId('');
      setLoginPassword('');
      return;
    }

    setLoginError('Incorrect login details. Please try again.');
  };

  const logout = () => {
    setSession(null);
    setActive('Dashboard');
    setSidebarOpen(false);
    setShowProfile(false);
    setShowNotifications(false);
    setSearch('');
    setLoginError('');
  };

  const addStudent = () => {
    if (!studentName.trim()) {
      notify('Please enter the student name.');
      return;
    }

    const newStudent = {
      id: `CPD/2026/${String(students.length + 1).padStart(3, '0')}`,
      name: studentName.trim(),
      programme: studentProgramme,
      year: 'Year 1',
      status: 'Active',
      email: 'student@example.com',
    };

    setStudents(previous => [newStudent, ...previous]);
    setStudentName('');
    setShowAddStudent(false);
    setActive('Students');
    notify('Demonstration student added successfully.');
  };

  const exportDemo = () => {
    const csv = [
      'Student Number,Name,Programme,Year,Status',
      ...students.map(s =>
        [s.id, s.name, s.programme, s.year, s.status]
          .map(v => `"${v}"`).join(',')
      )
    ].join('\n');

    const url = URL.createObjectURL(
      new Blob([csv], { type: 'text/csv' })
    );

    const link = document.createElement('a');
    link.href = url;
    link.download = 'campus-demo-students.csv';
    link.click();
    URL.revokeObjectURL(url);
    notify('Student demonstration report exported.');
  };

  if (!session) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="auth-brand">
            <div className="auth-brand-icon">
              <GraduationCap size={30} />
            </div>
            <h1>CAMPUS PORTAL</h1>
            <p>INSTITUTION MANAGEMENT SYSTEM</p>
          </div>

          <h2>Welcome back</h2>
          <p className="auth-subtitle">
            Sign in to access your campus portal.
          </p>

          <div className="auth-tabs">
            <button
              type="button"
              className={loginRole === 'admin' ? 'selected' : ''}
              onClick={() => {
                setLoginRole('admin');
                setLoginError('');
              }}
            >
              Administrator
            </button>

            <button
              type="button"
              className={loginRole === 'student' ? 'selected' : ''}
              onClick={() => {
                setLoginRole('student');
                setLoginError('');
              }}
            >
              Student
            </button>
          </div>

          <form onSubmit={handleLogin}>
            <label>
              {loginRole === 'admin' ? 'Username' : 'Student number'}
            </label>

            <input
              className="auth-input"
              value={loginId}
              onChange={event => setLoginId(event.target.value)}
              placeholder={
                loginRole === 'admin'
                  ? 'Enter username'
                  : 'Enter student number'
              }
              autoComplete="username"
              required
            />

            <label>Password</label>

            <input
              className="auth-input"
              type="password"
              value={loginPassword}
              onChange={event => setLoginPassword(event.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
              required
            />

            {loginError && (
              <div className="auth-error">{loginError}</div>
            )}

            <button className="auth-submit" type="submit">
              Sign in <ArrowUpRight size={17} />
            </button>
          </form>

          <div className="auth-demo-credentials">
            <strong>Demo access</strong>
            {loginRole === 'admin' ? (
              <span>Username: admin · Password: admin123</span>
            ) : (
              <span>Student number: CPD/2026/001 · Password: student123</span>
            )}
          </div>

          <div className="auth-footer">
            <span className="online-dot" />
            Demonstration environment
          </div>
        </div>
      </div>
    );
  }

  if (session === 'student') {
    return <StudentPortal onLogout={logout} />;
  }

  const pageTitle = active === 'Dashboard' ? 'Dashboard Overview' : active;

  const pageDescription: Record<Section, string> = {
    Dashboard: 'Here is what is happening across your institution today.',
    Students: 'Manage student profiles, records and enrolment information.',
    Programmes: 'View and manage academic programmes offered by the institution.',
    Courses: 'Organise courses, subjects and academic units.',
    Examinations: 'Manage examination schedules, marks and published results.',
    Timetables: 'View class schedules and academic activities.',
    Staff: 'Manage lecturers, instructors and institutional personnel.',
    Announcements: 'Share important notices and updates with your campus community.',
    Reports: 'Review institutional performance and academic summaries.',
    Settings: 'Manage institution preferences and portal configuration.',
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><GraduationCap size={25} /></div>
          <div className="brand-copy">
            <strong>CAMPUS PORTAL</strong>
            <span>DEMO MANAGEMENT SYSTEM</span>
          </div>
          <button
            className="mobile-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X />
          </button>
        </div>

        <div className="institution-card">
          <div className="institution-icon"><Building2 size={19} /></div>
          <div>
            <strong>Demo Institution</strong>
            <span>Academic Year 2026</span>
          </div>
          <ChevronDown size={15} />
        </div>

        <nav className="side-nav">
          {['MAIN', 'ACADEMICS', 'INSTITUTION', 'SYSTEM'].map(group => (
            <div className="nav-group" key={group}>
              <p className="nav-heading">{group}</p>

              {navigation.filter(item => item.group === group).map(item => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.name}
                    className={`nav-item ${active === item.name ? 'active' : ''}`}
                    onClick={() => {
                      setActive(item.name);
                      setSidebarOpen(false);
                      setSearch('');
                    }}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    <span>{item.name}</span>
                    {item.name === 'Announcements' && (
                      <span className="nav-count">3</span>
                    )}
                    {active === item.name && (
                      <span className="active-indicator" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><Sparkles size={17} /></div>
            <strong>Demo environment</strong>
            <p>
              This portal uses sample information for presentation purposes.
            </p>
            <span><span className="online-dot" /> System operational</span>
          </div>

          <div className="sidebar-user">
            <div className="avatar avatar-gold">AD</div>
            <div className="user-info">
              <strong>Administrator</strong>
              <span>Demo account</span>
            </div>
            <MoreHorizontal size={19} />
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu />
            </button>

            <div className="breadcrumb">
              <span>Campus Portal</span>
              <ChevronRight size={14} />
              <strong>{active}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="top-search">
              <Search size={17} />
              <input
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Search students..."
              />
            </div>

            <div className="top-action-wrap">
              <button
                className="icon-button notification-button"
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfile(false);
                }}
                aria-label="Notifications"
              >
                <Bell size={19} /><i />
              </button>

              {showNotifications && (
                <div className="dropdown-panel notification-panel">
                  <strong>Notifications</strong>
                  <p><span className="online-dot" /> 3 new announcements are available.</p>
                  <p><CheckCircle2 size={15} /> Examination results updated.</p>
                  <p><Clock size={15} /> Academic calendar reminder.</p>
                </div>
              )}
            </div>

            <div className="top-action-wrap">
              <button
                className="profile-button"
                onClick={() => {
                  setShowProfile(!showProfile);
                  setShowNotifications(false);
                }}
              >
                <div className="avatar avatar-gold">AD</div>
                <span>Administrator</span>
                <ChevronDown size={15} />
              </button>

              {showProfile && (
                <div className="dropdown-panel profile-panel">
                  <strong>Demo Administrator</strong>
                  <span>administrator@demo.edu</span>

                  <button
                    onClick={() => {
                      setActive('Settings');
                      setShowProfile(false);
                    }}
                  >
                    <Settings size={15} /> Portal settings
                  </button>

                  <button onClick={logout}>
                    <LogOut size={15} /> Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="page-content">
          <div className="demo-ribbon">
            <Sparkles size={14} /> INTERACTIVE DEMONSTRATION
            <span>•</span> SAMPLE DATA ONLY
          </div>

          <div className="page-heading">
            <div>
              <div className="eyebrow">INSTITUTION MANAGEMENT</div>
              <h1>{pageTitle}</h1>
              <p>{pageDescription[active]}</p>
            </div>

            <div className="heading-actions">
              {(active === 'Students' || active === 'Dashboard') && (
                <button
                  className="btn btn-primary"
                  onClick={() => setShowAddStudent(true)}
                >
                  <Plus size={17} /> Add student
                </button>
              )}

              <button className="btn btn-outline" onClick={exportDemo}>
                <Download size={16} /> Export
              </button>
            </div>
          </div>

          {active === 'Dashboard' && (
            <>
              <section className="welcome-banner">
                <div className="welcome-copy">
                  <span className="welcome-tag">
                    <Sparkles size={13} /> YOUR CAMPUS AT A GLANCE
                  </span>
                  <h2>Welcome back, Administrator</h2>
                  <p>Manage your institution efficiently from one central platform.</p>
                  <button
                    className="welcome-button"
                    onClick={() => setActive('Students')}
                  >
                    Explore student records <ArrowUpRight size={16} />
                  </button>
                </div>

                <div className="welcome-art">
                  <div className="art-circle circle-one" />
                  <div className="art-circle circle-two" />
                  <GraduationCap size={95} strokeWidth={1.1} />
                </div>

                <div className="banner-date">
                  <CalendarDays size={15} /> Wednesday, 25 November 2026
                </div>
              </section>

              <section className="stats-grid">
                <StatCard icon={Users} label="Total Students" value={students.length.toLocaleString()} change="+12.8%" note="Compared to last term" color="teal" />
                <StatCard icon={BookOpen} label="Programmes" value="24" change="+2 new" note="Academic programmes" color="blue" />
                <StatCard icon={UserRound} label="Teaching Staff" value="86" change="+4.2%" note="Across all departments" color="purple" />
                <StatCard icon={ClipboardList} label="Published Results" value="18" change="75%" note="Of current examination batches" color="gold" />
              </section>

              <section className="dashboard-grid">
                <div className="panel performance-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Academic Overview</h3>
                      <p>Student enrolment across the year</p>
                    </div>
                    <button
                      className="select-small"
                      onClick={() => notify('Showing academic year 2026.')}
                    >
                      2026 <ChevronDown size={14} />
                    </button>
                  </div>

                  <div className="chart-summary">
                    <strong>1,250</strong>
                    <span className="positive"><TrendingUp size={14} /> 8.6%</span>
                    <span>total enrolment</span>
                  </div>

                  <div className="bar-chart">
                    {[42, 56, 49, 68, 61, 78, 65, 88, 73, 94, 82, 100].map((height, i) => (
                      <div className="bar-column" key={i}>
                        <div className="bar-track">
                          <div
                            className={`bar-fill ${i === 11 ? 'bar-highlight' : ''}`}
                            style={{ height: `${height}%` }}
                          />
                        </div>
                        <span>{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}</span>
                      </div>
                    ))}
                  </div>

                  <div className="chart-legend">
                    <span><i className="legend-dot teal-dot" /> Student enrolment</span>
                    <span>Illustrative data</span>
                  </div>
                </div>

                <div className="panel activity-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Recent Activity</h3>
                      <p>Latest campus updates</p>
                    </div>
                    <button
                      className="text-link"
                      onClick={() => notify('You are viewing all recent demo activity.')}
                    >
                      View all
                    </button>
                  </div>

                  <div className="activity-list">
                    {activities.map((activity, i) => {
                      const Icon = activity.icon;

                      return (
                        <div className="activity-item" key={i}>
                          <div className={`activity-icon ${activity.color}`}>
                            <Icon size={17} />
                          </div>
                          <div className="activity-copy">
                            <strong>{activity.title}</strong>
                            <span>{activity.detail}</span>
                            <small>{activity.time}</small>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              <section className="dashboard-grid lower-grid">
                <div className="panel results-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Recent Examination Results</h3>
                      <p>Latest examination batches</p>
                    </div>
                    <button
                      className="text-link"
                      onClick={() => setActive('Examinations')}
                    >
                      View all <ArrowUpRight size={14} />
                    </button>
                  </div>

                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>COURSE</th>
                          <th>STUDENTS</th>
                          <th>DATE</th>
                          <th>STATUS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.slice(0, 3).map(item => (
                          <tr key={item.code}>
                            <td><strong>{item.course}</strong><small>{item.code}</small></td>
                            <td>{item.students}</td>
                            <td>{item.date}</td>
                            <td><StatusPill status={item.status} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="panel quick-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Quick Access</h3>
                      <p>Common tasks and shortcuts</p>
                    </div>
                  </div>

                  <div className="quick-links">
                    <QuickLink icon={Users} label="Student records" detail="Manage enrolment" onClick={() => setActive('Students')} />
                    <QuickLink icon={ClipboardList} label="Examinations" detail="Manage results" onClick={() => setActive('Examinations')} />
                    <QuickLink icon={CalendarDays} label="Timetables" detail="View schedules" onClick={() => setActive('Timetables')} />
                    <QuickLink icon={Megaphone} label="Announcements" detail="Post campus notices" onClick={() => setActive('Announcements')} />
                  </div>
                </div>
              </section>
            </>
          )}

          {active === 'Students' && (
            <div className="panel data-panel">
              <div className="panel-heading">
                <div>
                  <h3>Student Directory</h3>
                  <p>{students.length} sample student records</p>
                </div>
                <div className="table-actions">
                  <button className="btn btn-outline btn-small" onClick={() => notify('Filters are available in the full institutional version.')}>
                    <Filter size={15} /> Filter
                  </button>
                  <button className="btn btn-primary btn-small" onClick={() => setShowAddStudent(true)}>
                    <Plus size={15} /> Add student
                  </button>
                </div>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>STUDENT</th><th>STUDENT NUMBER</th><th>PROGRAMME</th>
                      <th>YEAR</th><th>STATUS</th><th>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map(student => (
                      <tr key={student.id}>
                        <td>
                          <div className="student-cell">
                            <div className="avatar avatar-teal">
                              {student.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                            </div>
                            <div>
                              <strong>{student.name}</strong>
                              <small>{student.email}</small>
                            </div>
                          </div>
                        </td>
                        <td>{student.id}</td>
                        <td>{student.programme}</td>
                        <td>{student.year}</td>
                        <td><StatusPill status={student.status} /></td>
                        <td>
                          <button className="row-action" onClick={() => notify(`Viewing sample profile for ${student.name}.`)}>
                            <Eye size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredStudents.length === 0 && (
                  <div className="empty-state">No matching students found.</div>
                )}
              </div>

              <div className="table-footer">
                Showing {filteredStudents.length} of {students.length} demonstration records
                <span>Sample information only</span>
              </div>
            </div>
          )}

          {active === 'Programmes' && (
            <div className="panel data-panel">
              <div className="panel-heading">
                <div>
                  <h3>Academic Programmes</h3>
                  <p>Programmes offered by the institution</p>
                </div>
                <button className="btn btn-primary btn-small" onClick={() => notify('Programme creation is available in a configured institutional version.')}>
                  <Plus size={15} /> Add programme
                </button>
              </div>

              <div className="programme-grid">
                {programmeData.map(p => (
                  <div className="programme-card" key={p.code}>
                    <div className="programme-top">
                      <div className="programme-icon"><GraduationCap size={22} /></div>
                      <StatusPill status={p.status} />
                    </div>
                    <h3>{p.name}</h3>
                    <span className="programme-code">{p.code}</span>
                    <div className="programme-meta">
                      <span><Users size={15} /> {p.students} students</span>
                      <span><Clock size={15} /> {p.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'Courses' && (
            <div className="panel data-panel">
              <div className="panel-heading">
                <div>
                  <h3>Course Catalogue</h3>
                  <p>Sample academic courses and subjects</p>
                </div>
                <button className="btn btn-primary btn-small" onClick={() => notify('Course creation is available in the full version.')}>
                  <Plus size={15} /> Add course
                </button>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>COURSE CODE</th><th>COURSE NAME</th><th>PROGRAMME</th><th>YEAR</th><th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['NUR 201', 'Human Anatomy', 'Nursing', 'Year 2'],
                      ['EDU 102', 'Educational Psychology', 'Primary Education', 'Year 1'],
                      ['MID 305', 'Maternal Health', 'Midwifery', 'Year 3'],
                      ['ICT 101', 'Introduction to ICT', 'Information Technology', 'Year 1'],
                      ['BUS 202', 'Business Management', 'Business Studies', 'Year 2'],
                      ['NUR 305', 'Community Health', 'Nursing', 'Year 3'],
                    ].map(row => (
                      <tr key={row[0]}>
                        <td><strong>{row[0]}</strong></td>
                        <td>{row[1]}</td>
                        <td>{row[2]}</td>
                        <td>{row[3]}</td>
                        <td><StatusPill status="Active" /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {active === 'Examinations' && (
            <div className="panel data-panel">
              <div className="panel-heading">
                <div>
                  <h3>Examination Management</h3>
                  <p>Examination batches and publication status</p>
                </div>
                <button className="btn btn-primary btn-small" onClick={() => notify('New examination batch form demonstration.')}>
                  <Plus size={15} /> New examination
                </button>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>COURSE</th><th>COURSE CODE</th><th>STUDENTS</th>
                      <th>LAST UPDATED</th><th>STATUS</th><th>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map(r => (
                      <tr key={r.code}>
                        <td><strong>{r.course}</strong></td>
                        <td>{r.code}</td>
                        <td>{r.students}</td>
                        <td>{r.date}</td>
                        <td><StatusPill status={r.status} /></td>
                        <td>
                          <button className="row-action" onClick={() => notify(`Opening ${r.course} demonstration results.`)}>
                            <Eye size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {active === 'Timetables' && (
            <div className="panel data-panel">
              <div className="panel-heading">
                <div>
                  <h3>Weekly Class Timetable</h3>
                  <p>Illustrative academic schedule</p>
                </div>
                <button className="btn btn-outline btn-small" onClick={() => notify('Timetable print preview is a demonstration feature.')}>
                  <Printer size={15} /> Print
                </button>
              </div>

              <div className="timetable-wrap">
                <table className="timetable">
                  <thead>
                    <tr>
                      <th>TIME</th><th>MONDAY</th><th>TUESDAY</th>
                      <th>WEDNESDAY</th><th>THURSDAY</th><th>FRIDAY</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['08:00–10:00', 'Human Anatomy', 'ICT Fundamentals', 'Community Health', 'English', 'Biology'],
                      ['10:30–12:30', 'Clinical Practice', 'Mathematics', 'Teaching Methods', 'Human Anatomy', 'Research'],
                      ['13:30–15:30', 'Communication', 'Midwifery', 'Psychology', 'Clinical Practice', 'Library Studies'],
                    ].map((row, i) => (
                      <tr key={i}>
                        {row.map((cell, j) => (
                          <td key={j}>
                            {j === 0
                              ? <strong>{cell}</strong>
                              : <span className="timetable-class">{cell}</span>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {active === 'Staff' && (
            <div className="panel data-panel">
              <div className="panel-heading">
                <div>
                  <h3>Staff Directory</h3>
                  <p>Institutional personnel and academic staff</p>
                </div>
                <button className="btn btn-primary btn-small" onClick={() => notify('Staff registration is available in a configured version.')}>
                  <Plus size={15} /> Add staff
                </button>
              </div>

              <div className="staff-grid">
                {staffData.map((staff, i) => (
                  <div className="staff-card" key={staff.email}>
                    <div className={`avatar staff-avatar avatar-${['teal', 'blue', 'purple', 'gold'][i]}`}>
                      {staff.name.split(' ').filter(Boolean).map(n => n[0]).slice(0, 2).join('')}
                    </div>
                    <h3>{staff.name}</h3>
                    <span className="staff-role">{staff.role}</span>
                    <p>{staff.department}</p>
                    <div className="staff-contact"><Mail size={14} />{staff.email}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'Announcements' && (
            <div className="announcement-grid">
              {[
                { title: 'Academic Calendar Update', category: 'ACADEMIC', date: '25 November 2026', body: 'Students and staff are reminded to review the updated academic calendar for the current semester.', color: 'teal' },
                { title: 'Examination Registration', category: 'EXAMINATIONS', date: '22 November 2026', body: 'Examination registration is open. Please confirm your course registration with the academic office.', color: 'blue' },
                { title: 'Student Orientation', category: 'STUDENT AFFAIRS', date: '18 November 2026', body: 'New students are invited to attend the orientation programme at the main campus hall.', color: 'gold' },
              ].map(a => (
                <div className="panel announcement-card" key={a.title}>
                  <div className={`announcement-accent ${a.color}`} />
                  <span className="announcement-category">{a.category}</span>
                  <h3>{a.title}</h3>
                  <small><CalendarDays size={14} />{a.date}</small>
                  <p>{a.body}</p>
                  <button className="text-link" onClick={() => notify(`Opening announcement: ${a.title}`)}>
                    Read announcement <ArrowUpRight size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {active === 'Reports' && (
            <div className="reports-grid">
              <div className="panel report-card">
                <div className="report-icon teal"><Users /></div>
                <h3>Student Enrolment Report</h3>
                <p>Overview of student numbers and programme distribution.</p>
                <button className="btn btn-outline btn-small" onClick={exportDemo}>
                  <Download size={15} /> Export report
                </button>
              </div>

              <div className="panel report-card">
                <div className="report-icon blue"><ClipboardList /></div>
                <h3>Examination Summary</h3>
                <p>Overview of examination batches and publication activity.</p>
                <button className="btn btn-outline btn-small" onClick={() => notify('Examination report prepared for demonstration.')}>
                  <FileText size={15} /> View report
                </button>
              </div>

              <div className="panel report-card">
                <div className="report-icon purple"><UserRound /></div>
                <h3>Staff Overview</h3>
                <p>Summary of academic and administrative personnel.</p>
                <button className="btn btn-outline btn-small" onClick={() => notify('Staff report prepared for demonstration.')}>
                  <FileText size={15} /> View report
                </button>
              </div>
            </div>
          )}

          {active === 'Settings' && (
            <div className="settings-grid">
              <div className="panel settings-card">
                <div className="settings-icon"><Building2 /></div>
                <div>
                  <h3>Institution Profile</h3>
                  <p>Demo Institution</p>
                  <span>Configure the institution name, logo and contact details in a full deployment.</span>
                </div>
                <button className="btn btn-outline btn-small" onClick={() => notify('Institution settings are sample-only.')}>
                  View details
                </button>
              </div>

              <div className="panel settings-card">
                <div className="settings-icon"><UserRound /></div>
                <div>
                  <h3>Account & Permissions</h3>
                  <p>Administrator account</p>
                  <span>Manage administrator accounts and access levels.</span>
                </div>
                <button className="btn btn-outline btn-small" onClick={() => notify('Account settings are sample-only.')}>
                  View details
                </button>
              </div>

              <div className="panel settings-card">
                <div className="settings-icon"><Activity /></div>
                <div>
                  <h3>System Information</h3>
                  <p>Demonstration environment</p>
                  <span>This version runs locally with sample data and no connected database.</span>
                </div>
                <StatusPill status="Operational" />
              </div>
            </div>
          )}
        </div>

        <footer className="footer">
          <span>© 2026 Campus Portal Demo</span>
          <span>Institution Management System <i /> Built for demonstration purposes</span>
        </footer>
      </main>

      {showAddStudent && (
        <div className="modal-backdrop" onClick={() => setShowAddStudent(false)}>
          <div className="modal" onClick={event => event.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <span className="eyebrow">STUDENT MANAGEMENT</span>
                <h2>Add demonstration student</h2>
                <p>This record exists only in this demo session.</p>
              </div>
              <button className="icon-button" onClick={() => setShowAddStudent(false)}>
                <X />
              </button>
            </div>

            <label>Student full name</label>
            <input
              className="form-input"
              value={studentName}
              onChange={event => setStudentName(event.target.value)}
              placeholder="Enter student's name"
            />

            <label>Academic programme</label>
            <select
              className="form-input"
              value={studentProgramme}
              onChange={event => setStudentProgramme(event.target.value)}
            >
              <option>Nursing</option>
              <option>Midwifery</option>
              <option>Primary Education</option>
              <option>Information Technology</option>
              <option>Business Studies</option>
            </select>

            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowAddStudent(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={addStudent}>
                <Plus size={16} /> Add student
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast">
          <CheckCircle2 size={18} />{toast}
        </div>
      )}
    </div>
  );
}

function StudentPortal({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="student-portal">
      <header className="student-topbar">
        <div className="student-brand">
          <div className="student-brand-icon"><GraduationCap size={25} /></div>
          <div>
            <strong>CAMPUS PORTAL</strong>
            <span>STUDENT PORTAL</span>
          </div>
        </div>

        <button className="student-logout" onClick={onLogout}>
          <LogOut size={17} /> Sign out
        </button>
      </header>

      <main className="student-content">
        <div className="demo-ribbon">
          <Sparkles size={14} /> STUDENT DEMONSTRATION ACCOUNT
        </div>

        <section className="student-welcome">
          <div>
            <span>STUDENT DASHBOARD</span>
            <h1>Welcome back, Amara!</h1>
            <p>Here is your academic information and campus activity.</p>
          </div>
          <div className="student-avatar">AB</div>
        </section>

        <section className="student-profile-grid">
          <div className="student-info-card">
            <span>STUDENT NUMBER</span>
            <strong>CPD/2026/001</strong>
          </div>
          <div className="student-info-card">
            <span>PROGRAMME</span>
            <strong>Nursing</strong>
          </div>
          <div className="student-info-card">
            <span>ACADEMIC YEAR</span>
            <strong>Year 2</strong>
          </div>
          <div className="student-info-card">
            <span>ACCOUNT STATUS</span>
            <strong className="student-active">Active</strong>
          </div>
        </section>

        <div className="student-section-heading">
          <h2>My Academic Information</h2>
          <p>Your latest academic records</p>
        </div>

        <section className="student-dashboard-grid">
          <div className="student-panel">
            <div className="student-panel-heading">
              <ClipboardList size={20} />
              <h3>Examination Results</h3>
            </div>

            {[
              { course: 'Human Anatomy', code: 'NUR 201', mark: '78%' },
              { course: 'Community Health', code: 'NUR 205', mark: '72%' },
              { course: 'Clinical Nursing', code: 'NUR 210', mark: '65%' },
            ].map(item => (
              <div className="student-result-row" key={item.code}>
                <div>
                  <strong>{item.course}</strong>
                  <span>{item.code}</span>
                </div>
                <strong className="result-mark">{item.mark}</strong>
                <span className="result-cleared">Cleared</span>
              </div>
            ))}

            <p className="student-note">
              <CheckCircle2 size={15} />
              These are illustrative demonstration results.
            </p>
          </div>

          <div className="student-panel">
            <div className="student-panel-heading">
              <CalendarDays size={20} />
              <h3>My Timetable</h3>
            </div>

            {[
              ['MON', 'Human Anatomy', '08:00 – 10:00'],
              ['TUE', 'Community Health', '10:00 – 12:00'],
              ['WED', 'Clinical Nursing', '08:00 – 11:00'],
              ['THU', 'Pharmacology', '13:00 – 15:00'],
            ].map(item => (
              <div className="student-timetable-row" key={item[0]}>
                <span>{item[0]}</span>
                <div>
                  <strong>{item[1]}</strong>
                  <small>{item[2]}</small>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="student-panel student-announcements">
          <div className="student-panel-heading">
            <Megaphone size={20} />
            <h3>Campus Announcements</h3>
          </div>

          <div className="student-announcement">
            <strong>Examination Results Published</strong>
            <p>Semester examination results are available for viewing.</p>
            <small>25 November 2026</small>
          </div>

          <div className="student-announcement">
            <strong>Academic Calendar Update</strong>
            <p>Please check the academic calendar for upcoming activities.</p>
            <small>22 November 2026</small>
          </div>
        </section>

        <footer className="student-footer">
          Campus Portal Demo · Student access · Sample information only
        </footer>
      </main>
    </div>
  );
}

function StatCard({
  icon: Icon, label, value, change, note, color
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  change: string;
  note: string;
  color: string;
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className={`stat-icon ${color}`}><Icon size={20} /></div>
        <span className="stat-change"><ArrowUpRight size={13} />{change}</span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      <div className="stat-note">{note}</div>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  return (
    <span className={`status-pill ${status.toLowerCase()}`}>
      <i />{status}
    </span>
  );
}

function QuickLink({
  icon: Icon, label, detail, onClick
}: {
  icon: React.ElementType;
  label: string;
  detail: string;
  onClick: () => void;
}) {
  return (
    <button className="quick-link" onClick={onClick}>
      <div className="quick-icon"><Icon size={18} /></div>
      <div>
        <strong>{label}</strong>
        <span>{detail}</span>
      </div>
      <ChevronRight size={17} />
    </button>
  );
}

export default App;