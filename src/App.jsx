import { useEffect, useState } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // جلب البيانات من الـ API المطلوب
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  // الفلترة بالاسم أو الإيميل (مطلوب أساسي في التاسك)
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <h2 style={{padding: '20px', textAlign: 'center'}}>جاري تحميل البيانات...</h2>;

  return (
    <div style={{ padding: '20px', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', backgroundColor: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
        
        <h1 style={{ textAlign: 'center', color: '#2c3e50', marginBottom: '30px' }}>User Management Dashboard</h1>
        
        {/* خانة البحث الاحترافية */}
        <div style={{ marginBottom: '20px' }}>
          <input 
            type="text" 
            placeholder="Search by name or email..." 
            style={{ padding: '12px 20px', width: '100%', borderRadius: '25px', border: '1px solid #ddd', fontSize: '16px', outline: 'none', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.05)' }}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* الجدول بتصميم نظيف */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#3498db', color: 'white' }}>
                <th style={{ padding: '15px' }}>Name</th>
                <th style={{ padding: '15px' }}>Email</th>
                <th style={{ padding: '15px' }}>City</th>
                <th style={{ padding: '15px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px' }}>{user.name}</td>
                  <td style={{ padding: '15px' }}>{user.email}</td>
                  <td style={{ padding: '15px' }}>{user.address.city}</td>
                  <td style={{ padding: '15px' }}>
                    <button 
                      onClick={() => setSelectedUser(user)}
                      style={{ backgroundColor: '#2ecc71', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* الـ Modal (نافذة التفاصيل) مطلوبة برضه */}
        {selectedUser && (
          <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
            <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '15px', width: '90%', maxWidth: '500px', position: 'relative' }}>
              <h2 style={{ marginTop: 0, color: '#2c3e50' }}>User Details</h2>
              <hr />
              <div style={{ lineHeight: '1.8', fontSize: '16px', marginTop: '20px' }}>
                <p><strong>Name:</strong> {selectedUser.name}</p>
                <p><strong>Username:</strong> {selectedUser.username}</p>
                <p><strong>Email:</strong> {selectedUser.email}</p>
                <p><strong>Phone:</strong> {selectedUser.phone}</p>
                <p><strong>Company:</strong> {selectedUser.company.name}</p>
                <p><strong>Website:</strong> {selectedUser.website}</p>
                <p><strong>Address:</strong> {selectedUser.address.street}, {selectedUser.address.city}</p>
              </div>
              <button 
                onClick={() => setSelectedUser(null)}
                style={{ marginTop: '20px', width: '100%', padding: '12px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;