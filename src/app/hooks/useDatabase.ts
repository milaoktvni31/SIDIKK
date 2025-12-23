import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { 
  Case, 
  Evidence, 
  Activity, 
  Report, 
  LabAsset,
  ChainOfCustody,
  LogbookEntry 
} from '../App'

export const useDatabase = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // CRUD untuk Cases
  const fetchCases = useCallback(async (): Promise<Case[]> => {
    try {
      const { data, error } = await supabase
        .from('cases')
        .select('*')
        .order('created_date', { ascending: false })

      if (error) throw error

      return data.map(item => ({
        id: item.id,
        caseNumber: item.case_number,
        caseName: item.case_name,
        refNumber: item.ref_number,
        client: item.client,
        analyst: item.analyst,
        status: item.status,
        createdDate: item.created_date,
        lastUpdated: item.last_updated
      }))
    } catch (err) {
      setError(err.message)
      return []
    }
  }, [])

  const addCase = useCallback(async (newCase: Omit<Case, 'id'>): Promise<Case | null> => {
    try {
      const { data, error } = await supabase
        .from('cases')
        .insert({
          case_number: newCase.caseNumber,
          case_name: newCase.caseName,
          ref_number: newCase.refNumber,
          client: newCase.client,
          analyst: newCase.analyst,
          status: newCase.status,
          created_date: newCase.createdDate,
          last_updated: newCase.lastUpdated
        })
        .select()
        .single()

      if (error) throw error

      return {
        id: data.id,
        caseNumber: data.case_number,
        caseName: data.case_name,
        refNumber: data.ref_number,
        client: data.client,
        analyst: data.analyst,
        status: data.status,
        createdDate: data.created_date,
        lastUpdated: data.last_updated
      }
    } catch (err) {
      setError(err.message)
      return null
    }
  }, [])

  const updateCase = useCallback(async (id: string, updates: Partial<Case>): Promise<boolean> => {
    try {
      const updateData: any = {}
      if (updates.caseNumber) updateData.case_number = updates.caseNumber
      if (updates.caseName) updateData.case_name = updates.caseName
      if (updates.refNumber) updateData.ref_number = updates.refNumber
      if (updates.client) updateData.client = updates.client
      if (updates.analyst) updateData.analyst = updates.analyst
      if (updates.status) updateData.status = updates.status
      updateData.last_updated = new Date().toISOString().split('T')[0]

      const { error } = await supabase
        .from('cases')
        .update(updateData)
        .eq('id', id)

      if (error) throw error
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }, [])

  const deleteCase = useCallback(async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('cases')
        .delete()
        .eq('id', id)

      if (error) throw error
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }, [])

  // CRUD untuk Evidence
  const fetchEvidence = useCallback(async (): Promise<Evidence[]> => {
    try {
      const { data, error } = await supabase
        .from('evidence')
        .select('*')
        .order('received_date', { ascending: false })

      if (error) throw error

      return data.map(item => ({
        id: item.id,
        caseId: item.case_id,
        deviceType: item.device_type,
        brand: item.brand,
        model: item.model,
        serialNumber: item.serial_number,
        physicalCondition: item.physical_condition,
        receivedDate: item.received_date,
        hashValue: item.hash_value,
        status: item.status
      }))
    } catch (err) {
      setError(err.message)
      return []
    }
  }, [])

  const addEvidence = useCallback(async (newEvidence: Omit<Evidence, 'id'>): Promise<Evidence | null> => {
    try {
      const { data, error } = await supabase
        .from('evidence')
        .insert({
          case_id: newEvidence.caseId,
          device_type: newEvidence.deviceType,
          brand: newEvidence.brand,
          model: newEvidence.model,
          serial_number: newEvidence.serialNumber,
          physical_condition: newEvidence.physicalCondition,
          received_date: newEvidence.receivedDate,
          hash_value: newEvidence.hashValue,
          status: newEvidence.status
        })
        .select()
        .single()

      if (error) throw error

      return {
        id: data.id,
        caseId: data.case_id,
        deviceType: data.device_type,
        brand: data.brand,
        model: data.model,
        serialNumber: data.serial_number,
        physicalCondition: data.physical_condition,
        receivedDate: data.received_date,
        hashValue: data.hash_value,
        status: data.status
      }
    } catch (err) {
      setError(err.message)
      return null
    }
  }, [])

  // CRUD untuk Activities
  const fetchActivities = useCallback(async (): Promise<Activity[]> => {
    try {
      const { data, error } = await supabase
        .from('activities')
        .select('*')
        .order('start_time', { ascending: false })

      if (error) throw error

      return data.map(item => ({
        id: item.id,
        caseId: item.case_id,
        activityType: item.activity_type,
        purpose: item.purpose,
        method: item.method,
        startTime: item.start_time,
        endTime: item.end_time,
        performedBy: item.performed_by,
        status: item.status
      }))
    } catch (err) {
      setError(err.message)
      return []
    }
  }, [])

  const addActivity = useCallback(async (newActivity: Omit<Activity, 'id'>): Promise<Activity | null> => {
    try {
      const { data, error } = await supabase
        .from('activities')
        .insert({
          case_id: newActivity.caseId,
          activity_type: newActivity.activityType,
          purpose: newActivity.purpose,
          method: newActivity.method,
          start_time: newActivity.startTime,
          end_time: newActivity.endTime,
          performed_by: newActivity.performedBy,
          status: newActivity.status
        })
        .select()
        .single()

      if (error) throw error

      return {
        id: data.id,
        caseId: data.case_id,
        activityType: data.activity_type,
        purpose: data.purpose,
        method: data.method,
        startTime: data.start_time,
        endTime: data.end_time,
        performedBy: data.performed_by,
        status: data.status
      }
    } catch (err) {
      setError(err.message)
      return null
    }
  }, [])

  // CRUD untuk Reports
  const fetchReports = useCallback(async (): Promise<Report[]> => {
    try {
      const { data, error } = await supabase
        .from('reports')
        .select('*')
        .order('created_date', { ascending: false })

      if (error) throw error

      return data.map(item => ({
        id: item.id,
        caseId: item.case_id,
        reportType: item.report_type,
        title: item.title,
        createdBy: item.created_by,
        createdDate: item.created_date,
        status: item.status,
        approvedBy: item.approved_by,
        approvalDate: item.approval_date
      }))
    } catch (err) {
      setError(err.message)
      return []
    }
  }, [])

  // CRUD untuk Assets
  const fetchAssets = useCallback(async (): Promise<LabAsset[]> => {
    try {
      const { data, error } = await supabase
        .from('lab_assets')
        .select('*')
        .order('name', { ascending: true })

      if (error) throw error

      return data.map(item => ({
        id: item.id,
        name: item.name,
        category: item.category,
        serialNumber: item.serial_number,
        condition: item.condition,
        lastCalibration: item.last_calibration,
        nextCalibration: item.next_calibration,
        location: item.location
      }))
    } catch (err) {
      setError(err.message)
      return []
    }
  }, [])

  const addAsset = useCallback(async (newAsset: Omit<LabAsset, 'id'>): Promise<LabAsset | null> => {
    try {
      const { data, error } = await supabase
        .from('lab_assets')
        .insert({
          name: newAsset.name,
          category: newAsset.category,
          serial_number: newAsset.serialNumber,
          condition: newAsset.condition,
          last_calibration: newAsset.lastCalibration,
          next_calibration: newAsset.nextCalibration,
          location: newAsset.location
        })
        .select()
        .single()

      if (error) throw error

      return {
        id: data.id,
        name: data.name,
        category: data.category,
        serialNumber: data.serial_number,
        condition: data.condition,
        lastCalibration: data.last_calibration,
        nextCalibration: data.next_calibration,
        location: data.location
      }
    } catch (err) {
      setError(err.message)
      return null
    }
  }, [])

  // Fetch semua data saat inisialisasi
  const fetchAllData = useCallback(async () => {
    setLoading(true)
    try {
      const [casesData, evidenceData, activitiesData, reportsData, assetsData] = await Promise.all([
        fetchCases(),
        fetchEvidence(),
        fetchActivities(),
        fetchReports(),
        fetchAssets()
      ])

      return {
        cases: casesData,
        evidence: evidenceData,
        activities: activitiesData,
        reports: reportsData,
        assets: assetsData
      }
    } catch (err) {
      setError(err.message)
      return {
        cases: [],
        evidence: [],
        activities: [],
        reports: [],
        assets: []
      }
    } finally {
      setLoading(false)
    }
  }, [fetchCases, fetchEvidence, fetchActivities, fetchReports, fetchAssets])

  // Subscribe ke realtime updates
  useEffect(() => {
    const subscription = supabase
      .channel('public-changes')
      .on('postgres_changes', { event: '*', schema: 'public' }, () => {
        fetchAllData()
      })
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [fetchAllData])

  return {
    loading,
    error,
    fetchAllData,
    // Cases
    fetchCases,
    addCase,
    updateCase,
    deleteCase,
    // Evidence
    fetchEvidence,
    addEvidence,
    // Activities
    fetchActivities,
    addActivity,
    // Reports
    fetchReports,
    // Assets
    fetchAssets,
    addAsset
  }
}