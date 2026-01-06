import React, { useState } from "react";

const GithubProfile = () => {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProfile = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`https://api.github.com/users/${username}`);
      if (!res.ok) throw new Error("User not found");
      const data = await res.json();
      setProfile(data);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div>
      <h2>GitHub Profile Finder</h2>
      <input
        placeholder="GitHub username"
        onChange={e => setUsername(e.target.value)}
      />
      <button onClick={fetchProfile}>Search</button>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {profile && (
        <div>
          <img src={profile.avatar_url} width="100" />
          <p>Repos: {profile.public_repos}</p>
          <p>Followers: {profile.followers}</p>
        </div>
      )}
    </div>
  );
};

export default GithubProfile;