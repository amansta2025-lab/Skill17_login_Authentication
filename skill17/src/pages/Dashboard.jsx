function Dashboard({ logoutUser}) {
    const user=localStorage.getItem("user");
    return (
        <div className="bg-white p-10 rounded-xl shadow text-center">
            <h1 className="text-2xl font-bold">Welcome, {user}!</h1>
            <p className="mt-4 text-gray-600">This is your dashboard.</p>
            <button 
                onClick={logoutUser}
                className="mt-6 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
                Logout
            </button>
        </div>
    );
}
export default Dashboard;
