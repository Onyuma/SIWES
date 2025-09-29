import axios from "axios";

async function userLogins() {
  const userLogin = await axios.get("apis/user");
  if (userLogin.status === 200) return userLogin.data;
  else
    throw {
      message: "Failed to fetch van",
      statusText: userLogin.statusText,
      status: userLogin.status,
    };
}

async function createUser(user: { email: string; password: string }) {
  await axios("/apis/create", { data: user, method: "post" });
}
async function auth(userData: { email: string; password: string }) {
  // await fetch("/apis/auth", { method: "post", body: JSON.stringify(userData) });
  const res = await axios.post("/apis/auth", userData, { method: "post" });
  console.log(res.status);
}

async function fetchVanId(id: string) {
  const request = await fetch(`/api/vans/${id}`);
  if (!request.ok) {
    throw {
      message: "Failed to fetch van",
      statusText: request.statusText,
      status: request.status,
    };
  }

  const response = await request.json();
  return response;
}

async function fetchVans() {
  const request = await fetch("apis/vans");

  if (!request.ok) {
    throw request;
  }
  const response = await request.json();
  return response;
}

async function serverApi() {
  const data = await axios.get("http://10.250.126.70:3000/image");
  return data.data;
}

async function testAxios() {
  // const instance = axios.create({baseURL: '/api/host'});
  // instance.interceptors.response.use(undefined, async (resp)=>{
  //   if(resp.response?.status !==400) {
  //     await refreshToken()
  //   }
  // })

  const data = axios({
    baseURL: "/api/host",
    url: "/vans",
    data: 100,
    method: "post",
  });

  console.log((await data).data);
}

async function check() {
  const instance = axios.create({ baseURL: "/api" });
  const data = await instance.request({
    method: "post",
    url: "/login",
    data: { email: "johnonyumaudu@gmail.com", password: "Onyuma" },
    transformRequest: [
      function (data) {
        const serializedData = { ...data, password: "Onyuma@2019" };
        return JSON.stringify(serializedData);
      },
    ],
  });

  if (data.status !== 200) {
    console.log(data.statusText);
  } else {
    console.log(data.user);
  }
}

async function fetchHostVans(id: string) {
  const request = await fetch("/api/host/vans", {
    method: "post",
    body: JSON.stringify(id),
  });
  const response = request.json();

  return response;
}

async function loginUser(creds: { email: string; password: string }) {
  // const response = await axios({
  //   url: "/api/login",
  //   data: JSON.stringify(creds),
  //   method: "post",
  // });
  // const data = response.data;

  const response = await fetch("/api/login", {
    method: "post",
    body: JSON.stringify(creds),
  });

  const data = await response.json();

  if (!response.ok) {
    throw {
      message: data.message,
      status: response.status,
      statusText: response.statusText,
    };
  }
  return data;
}

export {
  auth,
  createUser,
  check,
  fetchVanId,
  fetchVans,
  fetchHostVans,
  loginUser,
  testAxios,
  serverApi,
  userLogins,
};
