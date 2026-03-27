Page({
  data: {
    currentYear: 2026,
    currentMonth: 3,
    activeTab: 0,
    selectedDate: null,
    days: [],
    weekDays: ['一', '二', '三', '四', '五', '六', '日'],
    weekRange: '',
    normalDays: 0,
    abnormalDays: 0,
    showDetail: false,
    checkInRecord: null,
    checkOutRecord: null,
    workHours: '8小时25分钟'
  },

  onLoad() {
    const now = new Date()
    this.setData({
      currentYear: now.getFullYear(),
      currentMonth: now.getMonth() + 1,
      selectedDate: now.getDate(),
      normalDays: 26,
      abnormalDays: 0,
      showDetail: true,
      checkInRecord: {
        time: '09:00',
        status: '正常 (08:54)'
      },
      checkOutRecord: {
        time: '18:30',
        status: '正常 (18:49)'
      }
    })
    this.generateCalendar()
    this.updateWeekRange()
  },

  generateCalendar() {
    const year = this.data.currentYear
    const month = this.data.currentMonth - 1
    
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    let firstDayWeek = firstDay.getDay()
    firstDayWeek = firstDayWeek === 0 ? 6 : firstDayWeek - 1

    const days = []
    
    for (let i = 0; i < firstDayWeek; i++) {
      days.push({
        day: '',
        isCurrentMonth: false,
        hasRecord: false,
        isToday: false,
        isSelected: false
      })
    }

    const today = new Date()
    for (let i = 1; i <= daysInMonth; i++) {
      const isToday = today.getFullYear() === year && 
                      today.getMonth() === month && 
                      today.getDate() === i
      days.push({
        day: i,
        isCurrentMonth: true,
        hasRecord: i <= today.getDate(),
        isToday: isToday,
        isSelected: i === this.data.selectedDate
      })
    }

    this.setData({
      days: days
    })
  },

  updateWeekRange() {
    const now = new Date()
    const day = now.getDay()
    const diff = now.getDate() - day + (day === 0 ? -6 : 1)
    const monday = new Date(now.setDate(diff))
    const sunday = new Date(new Date(monday).setDate(monday.getDate() + 6))
    const start = `${monday.getMonth() + 1}月${monday.getDate()}日`
    const end = `${sunday.getMonth() + 1}月${sunday.getDate()}日`
    this.setData({
      weekRange: `${start}-${end}`
    })
  },

  switchTab(e) {
    const index = parseInt(e.currentTarget.dataset.index)
    this.setData({
      activeTab: index,
      showDetail: index === 0
    })
  },

  selectDay(e) {
    const day = e.currentTarget.dataset.day
    if (day && day.isCurrentMonth) {
      const days = this.data.days.map(d => ({
        ...d,
        isSelected: d.day === day.day
      }))
      
      const isToday = day.isToday
      this.setData({
        selectedDate: day.day,
        days: days,
        showDetail: true,
        checkInRecord: isToday ? {
          time: '09:00',
          status: '正常 (08:54)'
        } : null,
        checkOutRecord: isToday ? {
          time: '18:30',
          status: '正常 (18:49)'
        } : null
      })
    }
  }
})
