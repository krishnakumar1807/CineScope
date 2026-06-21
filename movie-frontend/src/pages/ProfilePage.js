import React from "react";

function ProfilePage() {

    const user =
        JSON.parse(localStorage.getItem("user"));

    return (

        <div className="container mt-5">

            <h2>My Profile</h2>

            <div className="card p-4">

                <h4>
                    👤 {user.username}
                </h4>

                <h5>
                    📧 {user.email}
                </h5>

            </div>

        </div>
    );
}

export default ProfilePage;