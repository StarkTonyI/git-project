import { Wrench, CheckCircle, Users, Award } from 'lucide-react';

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-6 py-20">
     

          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full">
              <Wrench className="w-4 h-4 text-orange-500" />
              <span className="text-orange-500 text-sm font-medium">Профессиональный сервис</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
              О нашем<br />
              <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                автосервисе
              </span>
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed">
              Мы — команда профессионалов с более чем 15-летним опытом работы в сфере
              автомобильного ремонта и обслуживания. Наша миссия — обеспечить каждому
              клиенту безопасность на дороге и уверенность в своем автомобиле.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex gap-4 p-5 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-orange-500/30 transition-all duration-300">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-orange-500" />
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Качество</h3>
                  <p className="text-gray-400 text-sm">Используем только оригинальные запчасти</p>
                </div>
              </div>

              <div className="flex gap-4 p-5 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-orange-500/30 transition-all duration-300">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-orange-500" />
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Опыт</h3>
                  <p className="text-gray-400 text-sm">Более 5000 довольных клиентов</p>
                </div>
              </div>

              <div className="flex gap-4 p-5 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-orange-500/30 transition-all duration-300">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-orange-500" />
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Гарантия</h3>
                  <p className="text-gray-400 text-sm">12 месяцев на все виды работ</p>
                </div>
              </div>

              <div className="flex gap-4 p-5 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-orange-500/30 transition-all duration-300">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center">
                    <Wrench className="w-6 h-6 text-orange-500" />
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Сервис</h3>
                  <p className="text-gray-400 text-sm">Диагностика и ремонт любой сложности</p>
                </div>
              </div>
            </div>

    
          </div>
        </div>
    </div>
  );
}

