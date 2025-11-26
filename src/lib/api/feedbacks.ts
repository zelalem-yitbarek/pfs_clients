import {api} from '../axios'

export const feedbackAPI={
    getfeedbacks:(params:Record<string,any>)=>api.get("/feedbacks",{params}),
    getfeeback:(id:string)=>api.get(`/feedbacks/${id}`),
    createfeedback:(formData:FormData)=>api.post('/feedbacks',formData,{headers:{"Content Type":"multipart/form-data"}}),
updatefeedback: (id: string, data: any) =>
    data instanceof FormData
      ? api.patch(`/feedbacks/${id}`, data, { headers: { "Content-Type": "multipart/form-data" } })
      : api.patch(`/feedbacks/${id}`, data),
  deleteTender: (id: string) => api.delete(`/feedbacks/${id}`),
  getTendersByCompany: ({ companyId, ...params }: { companyId: string; [key: string]: any }) => api.get(`/tenders/company/${companyId}`, { params }),
  updateTopTender: (id: string, isTop: boolean) => api.patch(`/tenders/top/${id}`, { isTop }),
} 
