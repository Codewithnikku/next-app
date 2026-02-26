import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  try {
    const { email, password, name, action } = await request.json();
    const client = await clientPromise;
    const db = client.db("spotify_clone");
    const users = db.collection("users");

    if (action === "signup") {
      const existingUser = await users.findOne({ email });
      if (existingUser) {
        return Response.json({ error: "User already exists" }, { status: 400 });
      }

      const newUser = {
        email,
        name,
        password, // In a real app, hash this!
        playHistory: [],
        userPlaylists: [],
        likedSongs: [],
        knownArtists: [],
        createdAt: new Date(),
      };

      await users.insertOne(newUser);
      const { password: _, ...userWithoutPassword } = newUser;
      return Response.json({ user: userWithoutPassword });
    }

    if (action === "login") {
      const user = await users.findOne({ email, password });
      if (!user) {
        return Response.json({ error: "Invalid credentials" }, { status: 401 });
      }

      const { password: _, ...userWithoutPassword } = user;
      return Response.json({ user: userWithoutPassword });
    }

    return Response.json({ error: "Invalid action" }, { status: 400 });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { email, data, type } = await request.json();
    const client = await clientPromise;
    const db = client.db("spotify_clone");
    const users = db.collection("users");

    let update = {};
    if (type === "history") update = { $set: { playHistory: data } };
    if (type === "playlists") update = { $set: { userPlaylists: data } };
    if (type === "liked") update = { $set: { likedSongs: data } };
    if (type === "artists") update = { $set: { knownArtists: data } };

    await users.updateOne({ email }, update);
    return Response.json({ success: true });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
