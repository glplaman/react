import { useEffect, useState } from "react";
import supabase from "../utils/supabase-client";
export default function ImgUpload() {
  const [avatar, setAvatar] = useState(null);
  const uploadImg = async (e) => {
    const file = e.target.files[0];
    const filePath = `${file.name}`;
    const { error } = await supabase.storage.from("avatar").upload(filePath, file);
    if (error) {
      console.error(error);
      return null;
    }
    const { data } = await supabase.storage.from("avatar").getPublicUrl(filePath);
    console.log(data);
    setAvatar(data.publicUrl);
  };
  return (
    <>
      <img src={avatar} alt="" />
      <form>
        <input type="file" accept="image/*" onChange={uploadImg} />
      </form>
    </>
  );
}
