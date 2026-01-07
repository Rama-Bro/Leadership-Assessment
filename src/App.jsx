import React, { useState } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

const questions = {
  factor1: {
    name: "이상적 영향력",
    shortName: "신뢰·일관성",
    definition: "말과 행동이 일치하고, 어려운 상황에서도 원칙을 지키며, 높은 윤리적 기준을 보여줌으로써 주변 사람들로부터 신뢰와 존경을 얻는 역량",
    items: [
      { id: "1-1", text: "나는 내가 한 말과 행동이 일치하도록 노력한다", reverse: false },
      { id: "1-2", text: "의사결정 상황에서 팀원들이 나의 의견을 신뢰한다고 느낀다", reverse: false },
      { id: "1-3", text: "나는 어려운 상황에서도 원칙을 지키려고 한다", reverse: false },
      { id: "1-4", text: "나는 개인적인 성과보다 원칙과 옳고 그름을 기준으로 판단하려고 한다", reverse: false },
      { id: "1-5", text: "나는 한 번 정한 기한이나 약속은 반드시 지키려고 한다", reverse: false },
      { id: "1-6", text: "팀원들은 나를 한결같은 사람이라고 생각하는 편이다", reverse: false },
      { id: "1-7", text: "팀원들은 나를 정직한 사람이라고 생각하는 편이다", reverse: false },
      { id: "1-8", text: "나는 상황이 달라지면 이전에 세웠던 기준을 바꾸는 편이다", reverse: true },
      { id: "1-9", text: "나는 원칙보다 현실적인 타협을 선택할 때가 많다", reverse: true },
      { id: "1-10", text: "나는 불가피한 상황에서는 이전에 한 말을 지키지 못해도 어쩔 수 없다고 생각한다", reverse: true },
    ]
  },
  factor2: {
    name: "영감적 동기부여",
    shortName: "비전·동기부여",
    definition: "명확한 방향과 매력적인 비전을 제시하고, 일의 의미와 목적을 공유하며, 도전적인 목표에 대한 열정과 낙관을 전달하여 구성원들의 동기와 몰입을 이끌어내는 역량",
    items: [
      { id: "2-1", text: "나는 함께 일하는 사람들에게 우리가 나아갈 방향을 명확하게 제시한다", reverse: false },
      { id: "2-2", text: "나는 팀원들과 일의 의미나 목적을 자주 공유한다", reverse: false },
      { id: "2-3", text: "팀원들은 나와 함께할 때 의욕이 높아진다고 느끼는 편이다", reverse: false },
      { id: "2-4", text: "나는 어려운 상황에서도 팀원들에게 긍정적인 에너지를 전달하려고 한다", reverse: false },
      { id: "2-5", text: "팀원들은 내가 일의 의미나 목적을 잘 설명해준다고 생각하는 편이다", reverse: false },
      { id: "2-6", text: "나는 팀원들이 내가 제시하는 비전이나 목표에 대해 충분히 공감하고 몰입하고 있다고 생각한다", reverse: false },
      { id: "2-7", text: "나는 힘든 시기에도 '우리는 해낼 수 있다'는 믿음을 동료들에게 표현한다", reverse: false },
      { id: "2-8", text: "나는 목표나 비전보다는 당장의 급한 일 처리에 더 집중하는 편이다", reverse: true },
      { id: "2-9", text: "나는 일의 의미보다는 결과와 성과를 강조하는 편이다", reverse: true },
      { id: "2-10", text: "나는 상황이 어려워지면 낙관적인 태도를 유지하기 어렵다", reverse: true },
    ]
  },
  factor3: {
    name: "지적 자극",
    shortName: "혁신 촉진",
    definition: "기존의 가정과 방식에 의문을 제기하도록 유도하고, 새로운 관점과 창의적 접근을 장려하며, 실패를 두려워하지 않고 시도할 수 있는 환경을 조성하는 역량",
    items: [
      { id: "3-1", text: "나는 함께 일하는 사람들에게 문제를 기존과 다른 관점에서 바라보도록 유도한다", reverse: false },
      { id: "3-2", text: "팀원들은 내가 새로운 아이디어에 열린 편이라고 생각한다", reverse: false },
      { id: "3-3", text: "나는 '원래 하던 방식'을 당연하게 여기지 않고 질문한다", reverse: false },
      { id: "3-4", text: "팀원들은 나와 함께할 때 새로운 시도를 해도 괜찮다고 느끼는 편이다", reverse: false },
      { id: "3-5", text: "나는 팀원들에게 현재의 방식이 최선인지 자주 질문한다", reverse: false },
      { id: "3-6", text: "나는 팀원들이 자신의 의견이 나와 다르더라도, 거리낌 없이 솔직하게 표현한다고 생각한다", reverse: false },
      { id: "3-7", text: "나는 시도했다가 실패한 것보다 시도하지 않은 것을 더 아쉬워한다", reverse: false },
      { id: "3-8", text: "나는 불확실한 새로운 시도보다는 이미 검증된 방식을 고수하는 것이 더 합리적이라고 생각한다", reverse: true },
      { id: "3-9", text: "나는 실패할 가능성이 있는 일에 투자하는 것을 좋아하지 않는다", reverse: true },
      { id: "3-10", text: "나는 효율을 위해 기존 방식을 유지하는 것이 낫다고 생각한다", reverse: true },
    ]
  },
  factor4: {
    name: "개별적 배려",
    shortName: "개인 관심·성장",
    definition: "함께 일하는 사람들 개개인의 강점, 약점, 욕구, 상황에 관심을 기울이고, 각자에게 맞는 방식으로 소통하며, 성장할 수 있는 기회와 지원을 제공하는 역량",
    items: [
      { id: "4-1", text: "나는 함께 일하는 사람들의 강점과 약점을 자세히 파악하고 있다", reverse: false },
      { id: "4-2", text: "팀원들은 내가 자신의 상황이나 고민에 관심을 가져준다고 느끼는 편이다", reverse: false },
      { id: "4-3", text: "나는 상대방에 따라 소통 방식을 다르게 조절한다", reverse: false },
      { id: "4-4", text: "팀원들은 나와 함께 일하면서 성장 기회를 얻는다고 느끼는 편이다", reverse: false },
      { id: "4-5", text: "나는 팀원 각자의 상황에 맞는 피드백을 주려고 노력한다", reverse: false },
      { id: "4-6", text: "나는 함께 일하는 사람들이 무엇을 원하는지 파악하려고 한다", reverse: false },
      { id: "4-7", text: "팀원들은 내가 자신의 강점이나 가능성을 알아봐 준다고 느끼는 편이다", reverse: false },
      { id: "4-8", text: "나는 사람마다 다르게 대하기보다 일관된 방식으로 대하는 것이 공정하다고 생각한다", reverse: true },
      { id: "4-9", text: "나는 업무 외적인 개인 사정까지 신경쓰는 것은 지나치다고 생각한다", reverse: true },
      { id: "4-10", text: "나는 구성원의 성장보다 당장의 성과가 우선시되는 것은 어쩔 수 없다고 생각한다", reverse: true },
    ]
  }
};

const scaleLabels = [
  { value: 1, label: "전혀 그렇지 않다" },
  { value: 2, label: "그렇지 않다" },
  { value: 3, label: "약간 그렇지 않다" },
  { value: 4, label: "약간 그렇다" },
  { value: 5, label: "그렇다" },
  { value: 6, label: "매우 그렇다" },
];

const factorColors = {
  factor1: "#3b82f6",
  factor2: "#10b981", 
  factor3: "#f59e0b",
  factor4: "#8b5cf6"
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('intro');
  const [currentFactor, setCurrentFactor] = useState(0);
  const [answers, setAnswers] = useState({});
  const [scores, setScores] = useState(null);

  const factorKeys = Object.keys(questions);
  const allItems = factorKeys.flatMap(key => 
    questions[key].items.map(item => ({ ...item, factor: key }))
  );
  const totalQuestions = allItems.length;
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / totalQuestions) * 100;

  const handleAnswer = (itemId, value) => {
    setAnswers(prev => ({ ...prev, [itemId]: value }));
  };

  const calculateScores = () => {
    const results = {};
    factorKeys.forEach(factorKey => {
      const factor = questions[factorKey];
      let totalScore = 0;
      factor.items.forEach(item => {
        const answer = answers[item.id] || 0;
        const score = item.reverse ? (7 - answer) : answer;
        totalScore += score;
      });
      const avgScore = totalScore / factor.items.length;
      const percentScore = ((avgScore - 1) / 5) * 100;
      results[factorKey] = {
        name: factor.name,
        shortName: factor.shortName,
        definition: factor.definition,
        rawScore: totalScore,
        avgScore: avgScore.toFixed(2),
        percentScore: Math.round(percentScore)
      };
    });
    const totalAvg = factorKeys.reduce((sum, key) => sum + parseFloat(results[key].avgScore), 0) / 4;
    results.total = {
      avgScore: totalAvg.toFixed(2),
      percentScore: Math.round(((totalAvg - 1) / 5) * 100)
    };
    return results;
  };

  const handleSubmit = () => {
    const results = calculateScores();
    setScores(results);
    setCurrentPage('result');
  };

  const getInterpretation = (percentScore) => {
    if (percentScore >= 80) return { level: "매우 높음", color: "text-blue-600", desc: "탁월한 수준입니다. 이 역량이 강점으로 작용하고 있습니다." };
    if (percentScore >= 60) return { level: "높음", color: "text-green-600", desc: "양호한 수준입니다. 지속적인 발휘가 필요합니다." };
    if (percentScore >= 40) return { level: "보통", color: "text-yellow-600", desc: "평균적인 수준입니다. 의식적인 노력이 도움이 됩니다." };
    if (percentScore >= 20) return { level: "낮음", color: "text-orange-600", desc: "개발이 필요한 영역입니다. 구체적인 행동 계획을 세워보세요." };
    return { level: "매우 낮음", color: "text-red-600", desc: "집중적인 개발이 필요합니다." };
  };

  const resetTest = () => {
    setAnswers({});
    setScores(null);
    setCurrentFactor(0);
    setCurrentPage('intro');
  };
  if (currentPage === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-xl p-8 max-w-2xl w-full">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🎯</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">리더 정체성 진단</h1>
            <p className="text-gray-500">Layer 1: 변혁적 리더십 역량 평가</p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 mb-8">
            <h2 className="font-semibold text-gray-800 mb-4">📋 검사 안내</h2>
            <ul className="space-y-2 text-gray-600">
              <li>• 총 <strong>40문항</strong>, 소요시간 약 <strong>10-15분</strong></li>
              <li>• 4개 하위영역으로 구성되어 있습니다</li>
              <li>• 정답이 없으니 솔직하게 응답해 주세요</li>
              <li>• 모든 문항에 응답해야 결과를 확인할 수 있습니다</li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-8">
            {factorKeys.map((key) => (
              <div key={key} className="p-4 rounded-xl border border-gray-200">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: factorColors[key] }}></div>
                  <span className="font-medium text-gray-800">{questions[key].shortName}</span>
                </div>
                <p className="text-sm text-gray-500">{questions[key].name}</p>
              </div>
            ))}
          </div>
          <button onClick={() => setCurrentPage('test')} className="w-full py-4 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors">
            검사 시작하기
          </button>
        </div>
      </div>
    );
  }

  if (currentPage === 'test') {
    const currentFactorKey = factorKeys[currentFactor];
    const currentFactorData = questions[currentFactorKey];
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm sticky top-0 z-10">
          <div className="max-w-3xl mx-auto px-4 py-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-500">영역 {currentFactor + 1} / 4</span>
              <span className="text-sm text-gray-500">{answeredCount} / {totalQuestions} 문항 완료</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        </div>
        <div className="max-w-3xl mx-auto px-4 py-6">
          <div className="rounded-2xl p-6 mb-6 text-white" style={{ backgroundColor: factorColors[currentFactorKey] }}>
            <h2 className="text-xl font-bold mb-1">{currentFactorData.name}</h2>
            <p className="text-white/80 text-sm">{currentFactorData.definition}</p>
          </div>
          <div className="space-y-4">
            {currentFactorData.items.map((item, idx) => (
              <div key={item.id} className="bg-white rounded-xl p-6 shadow-sm">
                <p className="text-gray-800 mb-4"><span className="text-gray-400 mr-2">{idx + 1}.</span>{item.text}</p>
                <div className="grid grid-cols-6 gap-2">
                  {scaleLabels.map((scale) => (
                    <button key={scale.value} onClick={() => handleAnswer(item.id, scale.value)}
                      className={`py-3 px-2 rounded-lg text-xs font-medium transition-all ${answers[item.id] === scale.value ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                      {scale.value}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-xs text-gray-400">
                  <span>전혀 그렇지 않다</span><span>매우 그렇다</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-8 pb-8">
            {currentFactor > 0 && (
              <button onClick={() => setCurrentFactor(prev => prev - 1)} className="flex-1 py-4 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-colors">이전 영역</button>
            )}
            {currentFactor < 3 ? (
              <button onClick={() => setCurrentFactor(prev => prev + 1)} className="flex-1 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">다음 영역</button>
            ) : (
              <button onClick={handleSubmit} disabled={answeredCount < totalQuestions}
                className={`flex-1 py-4 rounded-xl font-semibold transition-colors ${answeredCount < totalQuestions ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700'}`}>
                {answeredCount < totalQuestions ? `${totalQuestions - answeredCount}문항 남음` : '결과 확인하기'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (currentPage === 'result' && scores) {
    const radarData = factorKeys.map(key => ({ factor: scores[key].shortName, score: scores[key].percentScore, fullMark: 100 }));
    const barData = factorKeys.map(key => ({ name: scores[key].shortName, score: scores[key].percentScore, color: factorColors[key] }));
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">🎯 진단 결과 리포트</h1>
            <p className="text-gray-500">리더 정체성 진단 - Layer 1</p>
          </div>
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white mb-8">
            <div className="text-center">
              <p className="text-blue-100 mb-2">종합 리더십 점수</p>
              <div className="text-6xl font-bold mb-2">{scores.total.percentScore}점</div>
              <p className="text-blue-100">평균 {scores.total.avgScore} / 6.00</p>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">영역별 프로필</h2>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid /><PolarAngleAxis dataKey="factor" tick={{ fontSize: 12 }} /><PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar name="점수" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.5} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">영역별 점수</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData} layout="vertical">
                  <XAxis type="number" domain={[0, 100]} /><YAxis dataKey="name" type="category" width={80} tick={{ fontSize: 12 }} /><Tooltip />
                  <Bar dataKey="score" radius={[0, 8, 8, 0]}>{barData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}</Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="space-y-4 mb-8">
            <h2 className="text-xl font-bold text-gray-800">📊 영역별 상세 분석</h2>
            {factorKeys.map(key => {
              const factor = scores[key];
              const interp = getInterpretation(factor.percentScore);
              return (
                <div key={key} className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: factorColors[key] }}></div>
                        <h3 className="font-semibold text-gray-800">{factor.name}</h3>
                      </div>
                      <p className="text-sm text-gray-500">{factor.definition}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-800">{factor.percentScore}점</div>
                      <div className={`text-sm font-medium ${interp.color}`}>{interp.level}</div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                    <div className="h-3 rounded-full transition-all duration-500" style={{ width: `${factor.percentScore}%`, backgroundColor: factorColors[key] }}></div>
                  </div>
                  <p className="text-sm text-gray-600">{interp.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-green-50 rounded-2xl p-6">
              <h3 className="font-semibold text-green-800 mb-3">💪 상대적 강점</h3>
              {factorKeys.sort((a, b) => scores[b].percentScore - scores[a].percentScore).slice(0, 2).map(key => (
                <div key={key} className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-green-800">{scores[key].name} ({scores[key].percentScore}점)</span>
                </div>
              ))}
            </div>
            <div className="bg-orange-50 rounded-2xl p-6">
              <h3 className="font-semibold text-orange-800 mb-3">🎯 개발 필요 영역</h3>
              {factorKeys.sort((a, b) => scores[a].percentScore - scores[b].percentScore).slice(0, 2).map(key => (
                <div key={key} className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                  <span className="text-orange-800">{scores[key].name} ({scores[key].percentScore}점)</span>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center pb-8">
            <button onClick={resetTest} className="px-8 py-4 bg-gray-800 text-white rounded-xl font-semibold hover:bg-gray-900 transition-colors">다시 검사하기</button>
          </div>
        </div>
      </div>
    );
  }
  return null;
}
