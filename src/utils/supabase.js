import supabase from "./supabase-client"

export const insertData = async (db, obj) => {
  const { data, error } = await supabase.from(db).insert(obj).select()
  if (error) {
    if (error) throw error
    return;
  }
  return data
}

export const selectDataAll = async (db) => {
  const { data, error } = await supabase.from(db).select()
  if (error) {
    if (error) throw error
    return;
  }
  return data
}

export const updateData = async (db, obj) => {
  const { data, error } = await supabase.from(db).update(obj).eq("id", obj.id).select();
  if (error) {
    if (error) throw error
    return;
  }
  return data
}

export const deleteData = async (db, id) => {
  const { data, error } = await supabase.from(db).delete().eq("id", id).select();
  if (error) {
    if (error) throw error
    return;
  }
  return data
}

export const uploadFile = async (bucket, file) => {
  const { data, error } = await supabase.storage.from(bucket).uploadFile('public/' + file.name, file)
  if (error) {
    if (error) throw error
    return;
  }
  return data
}

export const getFileUrl = (bucket, path) => {
  const { data, error } = supabase.storage.from(bucket).getFileUrl(path)
  return data.publicUrl
}