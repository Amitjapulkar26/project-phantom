import { isCloudConfigured, supabase } from './supabase'
const LOCAL_KEY = 'phantom.records.v1'

function readLocal() {
  try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]') } catch { return [] }
}
function writeLocal(rows) { localStorage.setItem(LOCAL_KEY, JSON.stringify(rows)) }

export async function listRecords(type) {
  if (isCloudConfigured) {
    const { data, error } = await supabase.from('phantom_records').select('*').eq('record_type', type).order('created_at', { ascending: false })
    if (error) throw error
    return data.map(row => ({ id: row.id, type: row.record_type, ...row.payload, createdAt: row.created_at }))
  }
  return readLocal().filter(row => row.type === type).sort((a,b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
}

export async function addRecord(type, payload) {
  const record = { id: crypto.randomUUID(), type, ...payload, createdAt: new Date().toISOString() }
  if (isCloudConfigured) {
    const { data: auth } = await supabase.auth.getUser()
    if (!auth.user) throw new Error('Sign in before saving cloud records.')
    const { data, error } = await supabase.from('phantom_records').insert({ user_id: auth.user.id, record_type: type, payload }).select().single()
    if (error) throw error
    return { id: data.id, type, ...data.payload, createdAt: data.created_at }
  }
  writeLocal([record, ...readLocal()])
  return record
}

export async function updateRecord(id, type, payload) {
  if (isCloudConfigured) {
    const { error } = await supabase.from('phantom_records').update({ payload }).eq('id', id).eq('record_type', type)
    if (error) throw error
    return
  }
  writeLocal(readLocal().map(row => row.id === id ? { ...row, ...payload } : row))
}

export async function deleteRecord(id, type) {
  if (isCloudConfigured) {
    const { error } = await supabase.from('phantom_records').delete().eq('id', id).eq('record_type', type)
    if (error) throw error
    return
  }
  writeLocal(readLocal().filter(row => row.id !== id))
}
