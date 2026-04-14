import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from './store/store'
import { adduser, checkstatus, Deletedata, edituserrs, getdata, image, info } from './reduser/todo'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './components/ui/alert-dialog'
import { useFormik } from 'formik'

const App = () => {
  const dispatch = useDispatch()
  const { data, isloading, iserror, selected } = useSelector((state: RootState) => state.todo)
  const [edituser, setedtuser] = useState(null)
  const [openInfo, setOpenInfo] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    dispatch(getdata())
  }, [dispatch])

  let handleedit = (user) => {
    setedtuser(user)
    setValues({ Name: user.name, Description: user.description })
    setOpen(true)
  }

  const { handleChange, handleSubmit, setFieldValue, values, setValues, resetForm } = useFormik({
    initialValues: {
      id: "",
      Name: "",
      Description: "",
      file: null as File | null
    },
    onSubmit: (values) => {
      if (edituser) {
        dispatch(edituserrs({ id: edituser.id, name: values.Name, description: values.Description, file: values.file }))
        setOpen(false)
      } else {
        const formdata = new FormData()
        formdata.append("Name", values.Name)
        formdata.append("Description", values.Description)
        if (values.file) {
          formdata.append("Images", values.file)
        }
        dispatch(adduser(formdata))
        setOpen(false)
      }
      resetForm()
    }
  })

  if (isloading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-slate-50">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-slate-500 font-medium animate-pulse">Загрузка данных...</p>
      </div>
    )
  }

  if (iserror) {
    return (
      <div className="flex justify-center items-center h-screen bg-red-50 text-red-500 font-medium">
        ⚠️ Произошла ошибка при загрузке
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20 font-sans">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-black bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent tracking-tight">
            TASKFLOW
          </h1>
          
          <AlertDialog open={open} onOpenChange={(val) => { setOpen(val); if(!val) setedtuser(null); }}>
            <AlertDialogTrigger asChild>
              <button onClick={() => {resetForm(); setedtuser(null)}} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-indigo-100 active:scale-95">
                + Добавить
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent className="sm:max-w-[400px] rounded-3xl border-none shadow-2xl">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-2xl font-bold text-slate-800">
                  {edituser ? "Изменить задачу" : "Новая задача"}
                </AlertDialogTitle>
                <AlertDialogDescription asChild>
                  <form onSubmit={handleSubmit} className="space-y-5 mt-6">
                    <div className="group">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.1em] ml-1">Медиа</label>
                      <input
                        type="file"
                        className="w-full text-sm mt-1 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
                        onChange={(e) => setFieldValue("file", e.target.files?.[0])}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.1em] ml-1">Название</label>
                      <input 
                        className="w-full bg-slate-100 border-2 border-transparent rounded-2xl px-4 py-3.5 focus:bg-white focus:border-indigo-500 transition-all outline-none text-slate-900 font-medium mt-1" 
                        value={values.Name} 
                        onChange={handleChange} 
                        type="text" 
                        name='Name' 
                        placeholder="Введите название..."
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.1em] ml-1">Описание</label>
                      <textarea 
                        className="w-full bg-slate-100 border-2 border-transparent rounded-2xl px-4 py-3.5 focus:bg-white focus:border-indigo-500 transition-all outline-none text-slate-900 font-medium mt-1 min-h-[120px] resize-none" 
                        value={values.Description} 
                        onChange={handleChange} 
                        name='Description' 
                        placeholder="Детали задачи..."
                      />
                    </div>
                    <div className="flex gap-3 pt-4">
                       <AlertDialogCancel asChild>
                          <button className="flex-1 bg-slate-100 text-slate-500 font-bold py-3.5 rounded-2xl hover:bg-slate-200 transition-all">Отмена</button>
                       </AlertDialogCancel>
                       <button type='submit' className="flex-1 bg-indigo-600 text-white font-bold py-3.5 rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                        {edituser ? "Сохранить" : "Создать"}
                       </button>
                    </div>
                  </form>
                </AlertDialogDescription>
              </AlertDialogHeader>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((item) => (
            <div key={item.id} className="group bg-white rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 overflow-hidden flex flex-col h-full">
              <div className="relative h-56 bg-slate-50 p-3">
                <div className="flex gap-2 h-full overflow-x-auto snap-x scrollbar-hide rounded-[1.8rem]">
                  {item.images.length > 0 ? item.images.map((img, index) => (
                    <img
                      key={index}
                      src={`${image}/${img.imageName}`}
                      alt=""
                      className="w-full h-full object-cover snap-center flex-shrink-0"
                    />
                  )) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-300 italic">Нет фото</div>
                  )}
                </div>
                <div className="absolute top-6 right-6">
                  <input
                    checked={item.isCompleted}
                    onChange={() => dispatch(checkstatus(item.id))}
                    type="checkbox"
                    className="w-6 h-6 rounded-full cursor-pointer accent-indigo-600 shadow-sm"
                  />
                </div>
              </div>

              <div className="p-7 flex-grow">
                <div className={`inline-block px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase mb-4 ${
                  item.isCompleted ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'
                }`}>
                  {item.isCompleted ? 'Done' : 'Pending'}
                </div>
                <h2 className={`text-xl font-bold mb-3 ${item.isCompleted ? 'line-through text-slate-300' : 'text-slate-800'}`}>
                  {item.name}
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              </div>

              <div className="px-7 py-6 bg-slate-50/50 border-t border-slate-50 flex justify-between items-center mt-auto">
                <button 
                  onClick={() => { dispatch(info(item.id)); setOpenInfo(true) }}
                  className="text-xs font-bold text-indigo-600 hover:bg-indigo-100/50 px-4 py-2 rounded-xl transition-all"
                >
                  Инфо
                </button>
                <div className="flex gap-2">
                  <button onClick={() => handleedit(item)} className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-white rounded-xl transition-all shadow-sm">
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                  </button>
                  <button onClick={() => dispatch(Deletedata(item.id))} className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-white rounded-xl transition-all shadow-sm">
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AlertDialog open={openInfo} onOpenChange={setOpenInfo}>
        <AlertDialogContent className="rounded-[3rem] max-w-lg border-none p-8">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-3xl font-black text-slate-900">{selected?.name}</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="mt-6">
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                  {selected.images.map((img, i) => (
                    <img key={i} src={`${image}/${img.imageName}`} className="h-64 w-full object-cover rounded-[2rem] shadow-xl" alt="" />
                  ))}
                </div>
                <div className="bg-slate-50 p-6 rounded-[2rem] mt-4">
                   <p className="text-slate-600 text-lg leading-relaxed font-medium">{selected.name}</p>
                   <p className="text-slate-600 text-lg leading-relaxed font-medium">{selected.description}</p>
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-8">
            <AlertDialogAction className="bg-slate-900 hover:bg-black text-white font-bold px-10 py-4 rounded-2xl transition-all">
              Закрыть
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

export default App