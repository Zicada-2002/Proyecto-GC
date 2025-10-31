import React, { useState } from 'react';
import { Mail, User, Clock, Bell, LogOut, Edit2, Trash2 } from 'lucide-react';

const TiendaCarlos = () => {
  const [view, setView] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [products] = useState([
    { id: 1, name: 'Producto 1', image: '🎨' },
    { id: 2, name: 'Producto 2', image: '👕' },
    { id: 3, name: 'Producto 3', image: '👟' },
    { id: 4, name: 'Producto 4', image: '🎒' },
    { id: 5, name: 'Producto 5', image: '⌚' },
    { id: 6, name: 'Producto 6', image: '🎧' }
  ]);
  
  const [adminConfig, setAdminConfig] = useState({
    emailTemplate: '¡Bienvenido a la Tienda de Carlos! Gracias por registrarte. Estamos emocionados de tenerte con nosotros.',
    sendDelay: 0,
    gmailNotifications: true
  });

  const [formData, setFormData] = useState({ nombre: '', gmail: '' });
  const [editingUser, setEditingUser] = useState(null);
  const [editData, setEditData] = useState({ nombre: '', gmail: '' });

  const handleRegister = () => {
    if (formData.nombre && formData.gmail) {
      const newUser = {
        id: Date.now(),
        nombre: formData.nombre,
        gmail: formData.gmail,
        registeredAt: new Date().toISOString(),
        emailSent: false,
        isAdmin: false
      };
      
      setUsers([...users, newUser]);
      
      setTimeout(() => {
        setUsers(prev => prev.map(u => 
          u.id === newUser.id ? { ...u, emailSent: true } : u
        ));
        alert(`✅ Email de bienvenida enviado a ${formData.gmail}`);
      }, adminConfig.sendDelay * 1000);
      
      setCurrentUser(newUser);
      setFormData({ nombre: '', gmail: '' });
      setView('tienda');
    }
  };

  const handleInterested = (product) => {
    alert(`¡Gracias por tu interés en ${product.name}! Te contactaremos pronto.`);
  };

  const handleDeleteUser = (userId) => {
    if (confirm('¿Estás seguro de eliminar este usuario?')) {
      setUsers(users.filter(u => u.id !== userId));
    }
  };

  const startEdit = (user) => {
    setEditingUser(user.id);
    setEditData({ nombre: user.nombre, gmail: user.gmail });
  };

  const handleUpdateUser = (userId) => {
    setUsers(users.map(u => u.id === userId ? { ...u, ...editData } : u));
    setEditingUser(null);
  };

  if (view === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">USUARIO</h1>
          
          <div className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="nombres"
                value={formData.nombre}
                onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
            
            <div>
              <input
                type="email"
                placeholder="GMAIL"
                value={formData.gmail}
                onChange={(e) => setFormData({...formData, gmail: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
            
            <button
              onClick={handleRegister}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              enviar
            </button>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => setView('admin')}
              className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
            >
              Acceso Administrador
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'tienda') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">TIENDA DE CARLOS</h1>
            <div className="flex items-center gap-4">
              <span className="text-gray-600">Hola, {currentUser?.nombre}</span>
              <button
                onClick={() => {
                  setCurrentUser(null);
                  setView('login');
                }}
                className="flex items-center gap-2 text-red-600 hover:text-red-800"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map(product => (
              <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
                <div className="h-48 bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-6xl">
                  {product.image}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">{product.name}</h3>
                  <button
                    onClick={() => handleInterested(product)}
                    className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
                  >
                    interesado
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (view === 'admin') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">Panel de Administrador</h1>
            <button
              onClick={() => setView('login')}
              className="flex items-center gap-2 text-red-600 hover:text-red-800"
            >
              <LogOut size={20} /> Salir
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-2 mb-6">
                <User className="text-indigo-600" />
                <h2 className="text-xl font-bold">Usuarios Registrados</h2>
              </div>
              
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {users.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No hay usuarios registrados</p>
                ) : (
                  users.map(user => (
                    <div key={user.id} className="border-2 border-gray-200 rounded-lg p-4">
                      {editingUser === user.id ? (
                        <div className="space-y-3">
                          <input
                            type="text"
                            value={editData.nombre}
                            onChange={(e) => setEditData({...editData, nombre: e.target.value})}
                            className="w-full px-3 py-2 border rounded"
                            placeholder="Nombre"
                          />
                          <input
                            type="email"
                            value={editData.gmail}
                            onChange={(e) => setEditData({...editData, gmail: e.target.value})}
                            className="w-full px-3 py-2 border rounded"
                            placeholder="Gmail"
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleUpdateUser(user.id)}
                              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                            >
                              Guardar
                            </button>
                            <button
                              onClick={() => setEditingUser(null)}
                              className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="font-semibold text-gray-800">{user.nombre}</p>
                            <p className="text-sm text-gray-600">{user.gmail}</p>
                            <p className="text-xs text-gray-400 mt-1">
                              {user.emailSent ? '✅ Email enviado' : '⏳ Pendiente'}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => startEdit(user)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                            >
                              <Edit2 size={18} />
                            </button>
                            <button
                              onClick={() => handleDeleteUser(user.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="space-y-6">
              
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Mail className="text-indigo-600" />
                  <h2 className="text-lg font-bold">Plantilla de Email</h2>
                </div>
                <textarea
                  value={adminConfig.emailTemplate}
                  onChange={(e) => setAdminConfig({...adminConfig, emailTemplate: e.target.value})}
                  className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 min-h-32"
                  placeholder="Mensaje de bienvenida..."
                />
                <button className="w-full mt-3 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
                  Guardar Plantilla
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="text-indigo-600" />
                  <h2 className="text-lg font-bold">Tiempo de Envío</h2>
                </div>
                <div className="space-y-3">
                  <label className="block text-sm text-gray-600">
                    Retraso en segundos
                  </label>
                  <input
                    type="number"
                    value={adminConfig.sendDelay}
                    onChange={(e) => setAdminConfig({...adminConfig, sendDelay: parseInt(e.target.value) || 0})}
                    className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                    min="0"
                  />
                  <p className="text-xs text-gray-500">
                    Cada email se enviará {adminConfig.sendDelay} segundos después del registro
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Bell className="text-indigo-600" />
                  <h2 className="text-lg font-bold">Notificaciones Gmail</h2>
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={adminConfig.gmailNotifications}
                    onChange={(e) => setAdminConfig({...adminConfig, gmailNotifications: e.target.checked})}
                    className="w-5 h-5"
                  />
                  <span className="text-gray-700">
                    Activar notificaciones por Gmail
                  </span>
                </label>
              </div>

            </div>
          </div>
        </div>
      </div>
    );
  }
};

export default TiendaCarlos;