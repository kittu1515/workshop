// Local storage utilities for workshop management

export const storage = {
  // Users
  getUsers: () => {
    const users = localStorage.getItem('workshop_users');
    return users ? JSON.parse(users) : [];
  },
  
  saveUser: (user) => {
    const users = storage.getUsers();
    const existingUser = users.find(u => u.email === user.email);
    if (existingUser) {
      Object.assign(existingUser, user);
    } else {
      users.push(user);
    }
    localStorage.setItem('workshop_users', JSON.stringify(users));
  },
  
  getUserByEmail: (email) => {
    const users = storage.getUsers();
    return users.find(u => u.email === email);
  },
  
  // Workshops
  getWorkshops: () => {
    const workshops = localStorage.getItem('workshop_workshops');
    return workshops ? JSON.parse(workshops) : [];
  },
  
  saveWorkshop: (workshop) => {
    const workshops = storage.getWorkshops();
    const existingIndex = workshops.findIndex(w => w.id === workshop.id);
    if (existingIndex >= 0) {
      workshops[existingIndex] = workshop;
    } else {
      workshops.push(workshop);
    }
    localStorage.setItem('workshop_workshops', JSON.stringify(workshops));
  },
  
  deleteWorkshop: (id) => {
    const workshops = storage.getWorkshops();
    const filtered = workshops.filter(w => w.id !== id);
    localStorage.setItem('workshop_workshops', JSON.stringify(filtered));
  },
  
  // Registrations
  getRegistrations: () => {
    const registrations = localStorage.getItem('workshop_registrations');
    return registrations ? JSON.parse(registrations) : [];
  },
  
  saveRegistration: (registration) => {
    const registrations = storage.getRegistrations();
    const existing = registrations.find(r => r.userEmail === registration.userEmail && r.workshopId === registration.workshopId);
    if (existing) {
      Object.assign(existing, registration);
    } else {
      registrations.push(registration);
    }
    localStorage.setItem('workshop_registrations', JSON.stringify(registrations));
  },
  
  deleteRegistration: (userEmail, workshopId) => {
    const registrations = storage.getRegistrations();
    const filtered = registrations.filter(r => !(r.userEmail === userEmail && r.workshopId === workshopId));
    localStorage.setItem('workshop_registrations', JSON.stringify(filtered));
  },
  
  // Training Materials
  getMaterials: () => {
    const materials = localStorage.getItem('workshop_materials');
    return materials ? JSON.parse(materials) : [];
  },
  
  saveMaterial: (material) => {
    const materials = storage.getMaterials();
    const existingIndex = materials.findIndex(m => m.id === material.id);
    if (existingIndex >= 0) {
      materials[existingIndex] = material;
    } else {
      materials.push(material);
    }
    localStorage.setItem('workshop_materials', JSON.stringify(materials));
  },
  
  deleteMaterial: (id) => {
    const materials = storage.getMaterials();
    const filtered = materials.filter(m => m.id !== id);
    localStorage.setItem('workshop_materials', JSON.stringify(filtered));
  },
  
  // Chat Messages
  getChatMessages: () => {
    const messages = localStorage.getItem('workshop_chat');
    return messages ? JSON.parse(messages) : [];
  },
  
  saveChatMessage: (message) => {
    const messages = storage.getChatMessages();
    messages.push(message);
    localStorage.setItem('workshop_chat', JSON.stringify(messages));
  },
  
  // Current User Session
  getCurrentUser: () => {
    const user = localStorage.getItem('workshop_current_user');
    return user ? JSON.parse(user) : null;
  },
  
  setCurrentUser: (user) => {
    if (user) {
      localStorage.setItem('workshop_current_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('workshop_current_user');
    }
  },
  
  // Initialize demo data
  initializeDemoData: () => {
    // Check if already initialized
    if (localStorage.getItem('workshop_initialized')) {
      return;
    }
    
    // Demo admin user
    storage.saveUser({
      email: 'admin@workshop.com',
      password: 'admin123',
      name: 'Admin User',
      role: 'admin'
    });
    
    // Demo regular user
    storage.saveUser({
      email: 'user@workshop.com',
      password: 'user123',
      name: 'John Doe',
      role: 'user'
    });
    
    // Demo workshops
    const demoWorkshops = [
      {
        id: '1',
        title: 'Introduction to React',
        description: 'Learn the fundamentals of React and build your first application.',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        duration: '2 hours',
        instructor: 'Jane Smith',
        maxParticipants: 30,
        status: 'upcoming'
      },
      {
        id: '2',
        title: 'Advanced JavaScript',
        description: 'Deep dive into advanced JavaScript concepts and patterns.',
        date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        duration: '3 hours',
        instructor: 'Mike Johnson',
        maxParticipants: 25,
        status: 'upcoming'
      }
    ];
    
    demoWorkshops.forEach(workshop => {
      localStorage.setItem('workshop_workshops', JSON.stringify(storage.getWorkshops().concat([workshop])));
    });
    
    localStorage.setItem('workshop_initialized', 'true');
  }
};

