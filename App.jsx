import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent } from '@/components/ui/card.jsx';
import { Input } from '@/components/ui/input.jsx';
import {
  Dumbbell,
  Zap,
  User,
  TrendingUp,
  Droplets,
  Apple,
  History,
  BarChart3,
  UserCircle,
  ArrowLeft,
  CheckCircle,
  Heart,
  Play,
  Calendar,
  RotateCcw,
  X
} from 'lucide-react';
import iconImage from './assets/icon.png';
import { bancoDeExercicios, mapeamentoTreinos } from './bancoDeExercicios.js';
import { bancoDeAlimentos, mapeamentoAlimentos, valoresNutricionais } from './bancoDeAlimentos.js';
import './App.css';
import './animations.css';

function App() {
  const [activeTab, setActiveTab] = useState('treino');
  const [currentView, setCurrentView] = useState('main'); // 'main' ou 'cardio'
  const [waterCount, setWaterCount] = useState(0);
  const [dailyWaterGoal, setDailyWaterGoal] = useState(0);
  const [currentWeight, setCurrentWeight] = useState(104.4);
  const [isEditingWeight, setIsEditingWeight] = useState(false);
  const [tempWeight, setTempWeight] = useState(currentWeight);
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [workoutStarted, setWorkoutStarted] = useState(false);
  const [workoutData, setWorkoutData] = useState({});
  const [completedMeals, setCompletedMeals] = useState({});
  const [showWorkoutClassification, setShowWorkoutClassification] = useState(false);
  const [completedWorkouts, setCompletedWorkouts] = useState({});
  const [workoutHistory, setWorkoutHistory] = useState([]);
  const [nutritionHistory, setNutritionHistory] = useState([]);
  const [cardioHistory, setCardioHistory] = useState([]);
  const [showCardioModal, setShowCardioModal] = useState(false);
  const [selectedCardioType, setSelectedCardioType] = useState(null);
  const [cardioData, setCardioData] = useState({
    duration: '',
    distance: '',
    incline: ''
  });
  const [showExerciseModal, setShowExerciseModal] = useState(false);
  const [selectedExerciseIndex, setSelectedExerciseIndex] = useState(null);
  const [customWorkouts, setCustomWorkouts] = useState({});
  const [showFoodModal, setShowFoodModal] = useState(false);
  const [selectedFoodIndex, setSelectedFoodIndex] = useState(null);
  const [selectedMealKey, setSelectedMealKey] = useState(null);
  const [showFoodSubcategoryModal, setShowFoodSubcategoryModal] = useState(false);
  const [selectedFoodCategory, setSelectedFoodCategory] = useState(null);
  const [customMeals, setCustomMeals] = useState({});
  const [showWorkoutDetails, setShowWorkoutDetails] = useState(false);
  const [selectedWorkoutDetails, setSelectedWorkoutDetails] = useState(null);
  const [isProcessingBio, setIsProcessingBio] = useState(false);
  const [showBioConfirmation, setShowBioConfirmation] = useState(false);
  const [extractedBioData, setExtractedBioData] = useState({});

  const [bioData, setBioData] = useState({
    weight: 104.4,
    metabolism: 2047,
    muscleMass: 67.6,
    bodyFat: 32.1,
    fatMass: 33.5,
    water: 49.8,
    waterKg: 52.0,
    bmi: 32.2,
    visceralFat: 22.0,
    metabolicAge: 46,
    protein: 15.0,
    boneMass: 3.26,
    lbm: 70.87,
    height: 180,
    realAge: 36,
    skeletalMuscle: 35.9,
    skeletalMusclePercent: 34.4
  });

  // Carregar dados do localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('myjourney-data');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setActiveTab(parsed.activeTab || 'treino');
      setWaterCount(parsed.waterCount || 0);
      setCurrentWeight(parsed.currentWeight || 104.4);
      setCompletedMeals(parsed.completedMeals || {});
      setCompletedWorkouts(parsed.completedWorkouts || {});
      setWorkoutHistory(parsed.workoutHistory || []);
      setNutritionHistory(parsed.nutritionHistory || []);
      setCardioHistory(parsed.cardioHistory || []);
      setCustomWorkouts(parsed.customWorkouts || {});
      setCustomMeals(parsed.customMeals || {});
      setBioData(parsed.bioData || bioData);
    }
  }, []);

  // Calcular meta diária de água baseada no peso (35ml por kg)
  useEffect(() => {
    const goal = Math.round(currentWeight * 35);
    setDailyWaterGoal(goal);
  }, [currentWeight]);

  // Salvar dados no localStorage
  useEffect(() => {
    const dataToSave = {
      activeTab,
      waterCount,
      currentWeight,
      completedMeals,
      completedWorkouts,
      workoutHistory,
      nutritionHistory,
      cardioHistory,
      customWorkouts,
      customMeals,
      bioData
    };
    localStorage.setItem('myjourney-data', JSON.stringify(dataToSave));
  }, [activeTab, waterCount, currentWeight, completedMeals, completedWorkouts, workoutHistory, nutritionHistory, cardioHistory, customWorkouts, customMeals, bioData]);

  // Lógica para reiniciar os treinos semanais
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      // Domingo (0) às 21:00
      if (now.getDay() === 0 && now.getHours() === 21) {
        setCompletedWorkouts({});
      }
    }, 1000 * 60 * 30); // Verifica a cada 30 minutos

    return () => clearInterval(interval);
  }, []);

  // Lógica para reiniciar o consumo de água diariamente
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      // Todo dia às 23:59 (final do dia)
      if (now.getHours() === 23 && now.getMinutes() === 59) {
        setWaterCount(0);
      }
    }, 1000 * 60); // Verifica a cada minuto

    return () => clearInterval(interval);
  }, []);

  const workouts = {
    segunda: { title: 'Quadríceps', day: 'Segunda-feira', exercises: ['Extensora com pico de contração', 'Leg Press 45°', 'Agachamento Smith', 'Búlgaro sem step'] },
    terca: { title: 'Costas e Bíceps', day: 'Terça-feira', exercises: ['Puxada alta (pegada aberta)', 'Remada aberta (barra ou polia)', 'Remada unilateral com halter', 'Pullover na polia ou halter', 'Rosca direta (barra ou halteres)', 'Rosca alternada inclinada', 'Rosca scott ou no banco 45°', 'Martelo (halter ou corda)'] },
    quarta: { title: 'Peitoral e Tríceps', day: 'Quarta-feira', exercises: ['Supino Inclinado com Halteres', 'Supino Reto (barra ou máquina)', 'Supino Declinado (máquina ou Smith)', 'Crucifixo no Peck Deck', 'Tríceps Corda no Pulley Alto', 'Tríceps Testa (Polia meia altura)', 'Tríceps Corda (Polia altura da cabeça)'] },
    quinta: { title: 'Posterior de Coxa e Panturrilha', day: 'Quinta-feira', exercises: ['Cadeira Flexora Sentada', 'Mesa Flexora deitada', 'Agachamento Hack', 'Stiff barra', 'Panturrilha no hack'] },
    sexta: { title: 'Ombros', day: 'Sexta-feira', exercises: ['Desenvolvimento Militar (Barra ou Máquina)', 'Elevação Lateral com Halteres', 'Elevação Frontal (Halteres ou barra)', 'Remada Alta (Barra ou Halteres)', 'Elevação Lateral no Cabo (Unilateral)', 'Crucifixo invertido (máquina)'] }
  };

  const nutrition = {
    cafeManha: { title: 'Café da Manhã', time: '07:00h', foods: ['Pão francês: 50g', 'Ovos fritos: 100g', 'Fatia de mussarela: 30g', 'Requeijão leve: 30g', 'Leite integral: 200ml'], macros: { kcal: 520, protein: 28, carbs: 32, fat: 28 } },
    lancheManha: { title: 'Lanche da Manhã', time: '09:00h', foods: ['Whey pro fit: 30g', 'Leite semi desnatado: 200ml', 'Banana média: 100g', 'Creatina: 5g'], macros: { kcal: 380, protein: 32, carbs: 45, fat: 4 } },
    almoco: { title: 'Almoço', time: '11:30h', foods: ['Peito de frango grelhado: 150g', 'Arroz branco cozido: 150g', 'Feijão carioca cozido: 100g', 'Chuchu cozido: 100g', 'Azeite: 10g'], macros: { kcal: 680, protein: 42, carbs: 78, fat: 14 } },
    cafeTarde: { title: 'Café da Tarde', time: '16:00h', foods: ['Pão francês: 50g', 'Fatia mussarela: 30g', 'Ovos fritos: 100g', 'Leite integral: 200ml'], macros: { kcal: 490, protein: 26, carbs: 28, fat: 26 } },
    jantar: { title: 'Jantar', time: '20:00h', foods: ['Peito de frango grelhado: 150g', 'Arroz branco cozido: 100g', 'Feijão cozido: 100g', 'Beterraba cozida: 100g', 'Azeite: 10g'], macros: { kcal: 630, protein: 40, carbs: 65, fat: 12 } }
  };

  const cardioTypes = {
    corrida_esteira: { name: 'Corrida (Esteira)', icon: '👟', color: '#FF8F20' },
    caminhada_esteira: { name: 'Caminhada (Esteira)', icon: '🚶‍♂️', color: '#03A9F4' },
    bike_ergometrica: { name: 'Bike (Ergométrica)', icon: '🚲', color: '#F44336' },
    caminhada_parque: { name: 'Caminhada (Parque)', icon: '🌳', color: '#9C27B0' }
  };

  const handleWeightSave = () => {
    const newWeight = parseFloat(tempWeight);
    setCurrentWeight(newWeight);
    setBioData(prev => ({ ...prev, weight: newWeight }));
    setIsEditingWeight(false);
  };



  const handleWorkoutSelect = (workoutKey) => {
    setSelectedWorkout(workoutKey);
    setWorkoutStarted(false);
    setWorkoutData({});
  };

  const handleStartWorkout = () => setWorkoutStarted(true);

  const handleFinishWorkout = () => setShowWorkoutClassification(true);

  const handleWorkoutClassification = (intensity) => {
    const workoutRecord = {
      date: new Date().toISOString().split('T')[0],
      day: workouts[selectedWorkout].day,
      title: workouts[selectedWorkout].title,
      exercises: workouts[selectedWorkout].exercises.length,
      duration: 60,
      intensity: intensity,
      data: workoutData,
      type: 'workout'
    };
    setWorkoutHistory(prev => [...prev, workoutRecord]);
    setCompletedWorkouts(prev => ({ ...prev, [selectedWorkout]: true }));
    setShowWorkoutClassification(false);
    setSelectedWorkout(null);
    setWorkoutStarted(false);
    setWorkoutData({});
  };

  const handleMealComplete = (mealKey) => {
    const newCompletedMeals = { ...completedMeals, [mealKey]: !completedMeals[mealKey] };
    setCompletedMeals(newCompletedMeals);

    // Se o jantar foi concluído, reinicia as refeições para o dia seguinte
    if (mealKey === 'jantar' && newCompletedMeals[mealKey]) {
      setTimeout(() => {
        setCompletedMeals({});
      }, 500); // Pequeno delay para o usuário ver a marcação
    }

    const allMealsCompleted = Object.keys(nutrition).every(key => newCompletedMeals[key]);
    if (allMealsCompleted && !nutritionHistory.some(record => record.date === new Date().toISOString().split('T')[0])) {
      const totalMacros = Object.values(nutrition).reduce((acc, meal) => ({ kcal: acc.kcal + meal.macros.kcal, protein: acc.protein + meal.macros.protein, carbs: acc.carbs + meal.macros.carbs, fat: acc.fat + meal.macros.fat }), { kcal: 0, protein: 0, carbs: 0, fat: 0 });
      const nutritionRecord = { date: new Date().toISOString().split('T')[0], totalMacros, mealsCompleted: Object.keys(nutrition).length, type: 'nutrition' };
      setNutritionHistory(prev => [...prev, nutritionRecord]);
    }
  };

  const handleCardioClick = (cardioType) => {
    setSelectedCardioType(cardioType);
    setShowCardioModal(true);
    setCardioData({ duration: '', distance: '', incline: '' });
  };

  const handleCardioSave = () => {
    if (!cardioData.duration || !cardioData.distance) {
      alert('Duração e distância são obrigatórios!');
      return;
    }

    const cardioRecord = {
      date: new Date().toISOString().split('T')[0],
      type: 'cardio',
      cardioType: selectedCardioType,
      name: cardioTypes[selectedCardioType].name,
      duration: parseFloat(cardioData.duration),
      distance: parseFloat(cardioData.distance),
      incline: cardioData.incline ? parseFloat(cardioData.incline) : null,
      timestamp: new Date().toISOString()
    };

    setCardioHistory(prev => [...prev, cardioRecord]);
    setShowCardioModal(false);
    setSelectedCardioType(null);
    setCardioData({ duration: '', distance: '', incline: '' });
  };

  const updateExerciseData = (exerciseIndex, field, value) => {
    setWorkoutData(prev => ({ ...prev, [exerciseIndex]: { ...prev[exerciseIndex], [field]: value } }));
  };

  // Funções para troca de exercícios
  const handleExerciseSwap = (exerciseIndex) => {
    setSelectedExerciseIndex(exerciseIndex);
    setShowExerciseModal(true);
  };

  const handleExerciseSelect = (newExercise) => {
    if (selectedWorkout && selectedExerciseIndex !== null) {
      const workoutKey = selectedWorkout;
      const exerciseIndex = selectedExerciseIndex;
      
      // Atualiza o treino customizado
      setCustomWorkouts(prev => {
        const currentCustom = prev[workoutKey] || { ...workouts[workoutKey] };
        const newExercises = [...currentCustom.exercises];
        newExercises[exerciseIndex] = newExercise;
        
        return {
          ...prev,
          [workoutKey]: {
            ...currentCustom,
            exercises: newExercises
          }
        };
      });
    }
    
    setShowExerciseModal(false);
    setSelectedExerciseIndex(null);
  };

  const getCurrentWorkout = (workoutKey) => {
    return customWorkouts[workoutKey] || workouts[workoutKey];
  };

  const getAvailableExercises = () => {
    if (!selectedWorkout) return [];
    
    const muscleGroup = mapeamentoTreinos[selectedWorkout];
    return bancoDeExercicios[muscleGroup] || [];
  };

  // Funções para troca de alimentos
  const handleFoodSwap = (mealKey, foodIndex) => {
    setSelectedMealKey(mealKey);
    setSelectedFoodIndex(foodIndex);
    setShowFoodModal(true);
  };

  const handleFoodCategorySelect = (category, subcategory = null) => {
    if (subcategory) {
      // Se tem subcategoria, seleciona diretamente
      setSelectedFoodCategory({ category, subcategory });
      setShowFoodSubcategoryModal(true);
    } else if (category === 'leguminosas') {
      // Leguminosas não tem subcategoria
      setSelectedFoodCategory({ category, subcategory: null });
      setShowFoodSubcategoryModal(true);
    } else {
      // Mostra subcategorias
      setSelectedFoodCategory({ category, subcategoria: null });
      setShowFoodSubcategoryModal(true);
    }
    setShowFoodModal(false);
  };

  const handleFoodSelect = (newFood) => {
    if (selectedMealKey && selectedFoodIndex !== null) {
      const mealKey = selectedMealKey;
      const foodIndex = selectedFoodIndex;
      
      // Atualiza a refeição customizada
      setCustomMeals(prev => {
        const currentCustom = prev[mealKey] || { ...nutrition[mealKey] };
        const newFoods = [...currentCustom.foods];
        
        // Extrai a quantidade do alimento original
        const originalFood = newFoods[foodIndex];
        const quantityMatch = originalFood.match(/(\d+g|\d+ml)/);
        const quantity = quantityMatch ? quantityMatch[0] : '100g';
        
        // Substitui o alimento mantendo a quantidade
        newFoods[foodIndex] = `${newFood}: ${quantity}`;
        
        // Recalcula os macros
        const newMacros = calculateMacros(newFoods);
        
        return {
          ...prev,
          [mealKey]: {
            ...currentCustom,
            foods: newFoods,
            macros: newMacros
          }
        };
      });
    }
    
    setShowFoodSubcategoryModal(false);
    setShowFoodModal(false);
    setSelectedFoodIndex(null);
    setSelectedMealKey(null);
    setSelectedFoodCategory(null);
  };

  const getCurrentMeal = (mealKey) => {
    return customMeals[mealKey] || nutrition[mealKey];
  };

  const getAvailableFoodCategories = () => {
    return [
      { key: 'proteinas', name: 'Proteínas', hasSubcategories: true },
      { key: 'carboidratos', name: 'Carboidratos', hasSubcategories: true },
      { key: 'gorduras', name: 'Gorduras', hasSubcategories: true },
      { key: 'vegetais', name: 'Vegetais', hasSubcategories: true },
      { key: 'leguminosas', name: 'Leguminosas', hasSubcategories: false }
    ];
  };

  const getAvailableFoodSubcategories = () => {
    if (!selectedFoodCategory) return [];
    
    const { category } = selectedFoodCategory;
    
    if (category === 'leguminosas') {
      return bancoDeAlimentos[category] || [];
    }
    
    const categoryData = bancoDeAlimentos[category];
    if (!categoryData) return [];
    
    return Object.keys(categoryData).map(subcategory => ({
      key: subcategory,
      name: subcategory.charAt(0).toUpperCase() + subcategory.slice(1),
      foods: categoryData[subcategory]
    }));
  };

  const getAvailableFoods = () => {
    if (!selectedFoodCategory) return [];
    
    const { category, subcategory } = selectedFoodCategory;
    
    if (category === 'leguminosas') {
      return bancoDeAlimentos[category] || [];
    }
    
    if (subcategory) {
      return bancoDeAlimentos[category][subcategory] || [];
    }
    
    return [];
  };

  const calculateMacros = (foods) => {
    let totalKcal = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    foods.forEach(food => {
      const foodName = food.split(':')[0].trim();
      const quantityMatch = food.match(/(\d+(?:\.\d+)?)(g|ml)/);
      const quantity = quantityMatch ? parseFloat(quantityMatch[1]) : 100;
      const unit = quantityMatch ? quantityMatch[2] : 'g';
      
      const nutritionData = valoresNutricionais[foodName];
      if (nutritionData) {
        const factor = quantity / 100; // Valores são por 100g/ml
        totalKcal += nutritionData.kcal * factor;
        totalProtein += nutritionData.protein * factor;
        totalCarbs += nutritionData.carbs * factor;
        totalFat += nutritionData.fat * factor;
      }
    });

    return {
      kcal: Math.round(totalKcal),
      protein: Math.round(totalProtein),
      carbs: Math.round(totalCarbs),
      fat: Math.round(totalFat)
    };
  };

  // Função para abrir detalhes do treino
  const handleWorkoutDetailsClick = (workoutItem) => {
    setSelectedWorkoutDetails(workoutItem);
    setShowWorkoutDetails(true);
  };

  // Funções para análise de progressão
  const getWorkoutProgressionAnalysis = () => {
    const progressionCards = [];
    
    // Agrupa treinos por grupo muscular
    const workoutsByMuscleGroup = {};
    workoutHistory.forEach(workout => {
      const muscleGroup = workout.muscleGroup || workout.day;
      if (!workoutsByMuscleGroup[muscleGroup]) {
        workoutsByMuscleGroup[muscleGroup] = [];
      }
      workoutsByMuscleGroup[muscleGroup].push(workout);
    });

    // Para cada grupo muscular, verifica se há pelo menos 2 treinos
    Object.entries(workoutsByMuscleGroup).forEach(([muscleGroup, workouts]) => {
      if (workouts.length >= 2) {
        // Ordena por data (mais recente primeiro)
        const sortedWorkouts = workouts.sort((a, b) => new Date(b.date) - new Date(a.date));
        const latestWorkout = sortedWorkouts[0];
        const previousWorkout = sortedWorkouts[1];
        
        const analysis = calculateProgressionAnalysis(latestWorkout, previousWorkout);
        if (analysis) {
          progressionCards.push({
            muscleGroup,
            analysis,
            latestDate: latestWorkout.date,
            previousDate: previousWorkout.date
          });
        }
      }
    });

    return progressionCards.sort((a, b) => new Date(b.latestDate) - new Date(a.latestDate));
  };

  const calculateProgressionAnalysis = (currentWorkout, previousWorkout) => {
    if (!currentWorkout.exerciseDetails || !previousWorkout.exerciseDetails) {
      return null;
    }

    // Calcula volume total para ambos os treinos
    const currentVolume = calculateTotalVolume(currentWorkout.exerciseDetails);
    const previousVolume = calculateTotalVolume(previousWorkout.exerciseDetails);
    
    const volumeDifference = currentVolume - previousVolume;
    const volumePercentage = previousVolume > 0 ? ((volumeDifference / previousVolume) * 100) : 0;

    // Analisa progressão por exercício
    const exerciseProgressions = [];
    const commonExercises = findCommonExercises(currentWorkout.exerciseDetails, previousWorkout.exerciseDetails);
    
    commonExercises.forEach(exerciseName => {
      const currentExercise = currentWorkout.exerciseDetails.find(ex => ex.name === exerciseName);
      const previousExercise = previousWorkout.exerciseDetails.find(ex => ex.name === exerciseName);
      
      if (currentExercise && previousExercise) {
        const currentMaxWeight = getMaxWeight(currentExercise.sets);
        const previousMaxWeight = getMaxWeight(previousExercise.sets);
        
        if (currentMaxWeight > previousMaxWeight) {
          exerciseProgressions.push({
            exercise: exerciseName,
            previousWeight: previousMaxWeight,
            currentWeight: currentMaxWeight,
            improvement: currentMaxWeight - previousMaxWeight,
            isNewPR: true
          });
        }
      }
    });

    return {
      volumeTotal: {
        current: currentVolume,
        previous: previousVolume,
        difference: volumeDifference,
        percentage: volumePercentage
      },
      exerciseProgressions,
      hasProgressions: exerciseProgressions.length > 0 || volumeDifference > 0
    };
  };

  const calculateTotalVolume = (exerciseDetails) => {
    let totalVolume = 0;
    exerciseDetails.forEach(exercise => {
      if (exercise.sets) {
        exercise.sets.forEach(set => {
          const weight = parseFloat(set.weight) || 0;
          const reps = parseFloat(set.reps) || 0;
          totalVolume += weight * reps;
        });
      }
    });
    return Math.round(totalVolume);
  };

  const findCommonExercises = (currentExercises, previousExercises) => {
    const currentNames = currentExercises.map(ex => ex.name);
    const previousNames = previousExercises.map(ex => ex.name);
    return currentNames.filter(name => previousNames.includes(name));
  };

  const getMaxWeight = (sets) => {
    if (!sets || sets.length === 0) return 0;
    return Math.max(...sets.map(set => parseFloat(set.weight) || 0));
  };

  // Funções para o Dashboard de Hidratação
  const addWater = (amount) => {
    setWaterCount(prev => Math.min(prev + amount, dailyWaterGoal));
  };

  const getWaterProgress = () => {
    if (dailyWaterGoal === 0) return 0;
    return Math.min((waterCount / dailyWaterGoal) * 100, 100);
  };

  // Funções para Scanner de Bioimpedância
  const handleBioScan = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*,application/pdf';
    input.onchange = handleFileSelect;
    input.click();
  };

  const handleFileSelect = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setIsProcessingBio(true);
    
    try {
      // Simular processamento OCR (em produção, usaria uma API real como Google Vision)
      await simulateOCRProcessing(file);
    } catch (error) {
      console.error('Erro no processamento:', error);
      alert('Erro ao processar o arquivo. Tente novamente.');
      setIsProcessingBio(false);
    }
  };

  const simulateOCRProcessing = async (file) => {
    // Simular delay de processamento
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Simular dados extraídos (em produção, viria da API OCR)
    const mockExtractedData = {
      weight: '105.2',
      bodyFat: '31.8',
      muscleMass: '68.1',
      metabolism: '2055',
      bmi: '32.5',
      visceralFat: '21',
      water: '50.2',
      waterKg: '52.8',
      skeletalMuscle: '36.2',
      skeletalMusclePercent: '34.6',
      fatMass: '33.4',
      boneMass: '3.28',
      protein: '15.2',
      lbm: '71.2',
      metabolicAge: '45'
    };
    
    setExtractedBioData(mockExtractedData);
    setIsProcessingBio(false);
    setShowBioConfirmation(true);
  };

  const handleBioConfirmation = () => {
    // Atualizar dados da bioimpedância
    setBioData(prev => ({
      ...prev,
      weight: parseFloat(extractedBioData.weight),
      bodyFat: parseFloat(extractedBioData.bodyFat),
      muscleMass: parseFloat(extractedBioData.muscleMass),
      metabolism: parseFloat(extractedBioData.metabolism),
      bmi: parseFloat(extractedBioData.bmi),
      visceralFat: parseFloat(extractedBioData.visceralFat),
      water: parseFloat(extractedBioData.water),
      waterKg: parseFloat(extractedBioData.waterKg),
      skeletalMuscle: parseFloat(extractedBioData.skeletalMuscle),
      skeletalMusclePercent: parseFloat(extractedBioData.skeletalMusclePercent),
      fatMass: parseFloat(extractedBioData.fatMass),
      boneMass: parseFloat(extractedBioData.boneMass),
      protein: parseFloat(extractedBioData.protein),
      lbm: parseFloat(extractedBioData.lbm),
      metabolicAge: parseFloat(extractedBioData.metabolicAge)
    }));

    // Atualizar peso atual
    setCurrentWeight(parseFloat(extractedBioData.weight));
    
    setShowBioConfirmation(false);
    setExtractedBioData({});
    
    // Feedback de sucesso
    alert('Dados atualizados com sucesso! ✅');
  };

  const tabs = [
    { id: 'treino', icon: Dumbbell, label: 'Treino', color: '#15FF50' },
    { id: 'nutricao', icon: Apple, label: 'Nutrição', color: '#FFE716' },
    { id: 'historico', icon: History, label: 'Histórico', color: '#A000FF' },
    { id: 'progresso', icon: BarChart3, label: 'Progresso', color: '#22AAFF' },
    { id: 'perfil', icon: UserCircle, label: 'Perfil', color: '#FF492D' }
  ];

  const getWeekDays = () => {
    const today = new Date();
    const days = [];
    for (let i = -3; i <= 3; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push({
        day: date.getDate(),
        isToday: i === 0
      });
    }
    return days;
  };

  const getWeekCardioSessions = () => {
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - 7);
    
    return cardioHistory.filter(session => {
      const sessionDate = new Date(session.date);
      return sessionDate >= weekStart;
    }).length;
  };

  const getLastCardioComparison = () => {
    if (cardioHistory.length < 2) return null;
    
    const lastSession = cardioHistory[cardioHistory.length - 1];
    const previousSessions = cardioHistory.filter(session => 
      session.cardioType === lastSession.cardioType && session.date !== lastSession.date
    );
    
    if (previousSessions.length === 0) return null;
    
    const previousSession = previousSessions[previousSessions.length - 1];
    const difference = lastSession.distance - previousSession.distance;
    
    return {
      current: lastSession.distance,
      previous: previousSession.distance,
      difference: difference,
      isImprovement: difference > 0
    };
  };

  const getCardioProgressData = () => {
    const progressData = {};
    
    Object.keys(cardioTypes).forEach(type => {
      const sessions = cardioHistory.filter(session => session.cardioType === type);
      if (sessions.length >= 2) {
        progressData[type] = {
          sessions: sessions.length,
          totalDistance: sessions.reduce((sum, session) => sum + session.distance, 0),
          avgDistance: sessions.reduce((sum, session) => sum + session.distance, 0) / sessions.length,
          color: cardioTypes[type].color,
          name: cardioTypes[type].name
        };
      }
    });
    
    return progressData;
  };

  const renderCardioMap = () => {
    const weekDays = getWeekDays();
    const weekSessions = getWeekCardioSessions();
    const comparison = getLastCardioComparison();

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="sticky top-0 z-20 bg-white shadow-sm">
          <div className="px-6 py-4">
            <div className="flex items-center gap-3 mb-4">
              <Button variant="outline" size="sm" onClick={() => setCurrentView('main')}>
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <h1 className="text-2xl font-bold text-gray-800">Mapa de Cardio</h1>
            </div>
            
            {/* Linha do Tempo Semanal */}
            <div className="flex justify-center gap-2 mb-4">
              {weekDays.map((day, index) => (
                <div
                  key={index}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium ${
                    day.isToday 
                      ? 'bg-orange-500 text-white' 
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {day.day}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 py-4 space-y-4">
          {/* Hub de Atividades */}
          <Card className="shadow-md">
            <CardContent className="p-4">
              <h3 className="font-semibold text-gray-800 mb-4">Atividades de Cardio</h3>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(cardioTypes).map(([key, cardio]) => (
                  <Button
                    key={key}
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center gap-2"
                    onClick={() => handleCardioClick(key)}
                  >
                    <span className="text-2xl">{cardio.icon}</span>
                    <span className="text-xs font-medium">{cardio.name}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Cards de Análise Rápida */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="shadow-md">
              <CardContent className="p-4">
                <h4 className="font-semibold text-gray-800 mb-2">Resumo da Semana</h4>
                <p className="text-2xl font-bold text-orange-500">{weekSessions}</p>
                <p className="text-sm text-gray-600">sessões realizadas</p>
              </CardContent>
            </Card>

            <Card className="shadow-md">
              <CardContent className="p-4">
                <h4 className="font-semibold text-gray-800 mb-2">Histórico Comparativo</h4>
                {comparison ? (
                  <div>
                    <p className="text-sm text-gray-600">
                      Hoje: {comparison.current} km
                    </p>
                    <p className="text-sm text-gray-600">
                      Anterior: {comparison.previous} km
                    </p>
                    <p className={`text-sm font-medium ${comparison.isImprovement ? 'text-green-600' : 'text-red-600'}`}>
                      {comparison.isImprovement ? '↑' : '↓'} {Math.abs(comparison.difference).toFixed(1)} km
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">Dados insuficientes</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    if (currentView === 'cardio') {
      return renderCardioMap();
    }

    if (selectedWorkout) {
      const workout = getCurrentWorkout(selectedWorkout);
      return (
        <div className="px-4 pb-4 space-y-3">
          <div className="flex items-center gap-3 mb-4">
            <Button variant="outline" size="sm" onClick={() => setSelectedWorkout(null)}><ArrowLeft className="w-4 h-4" /></Button>
            <div>
              <h2 className="text-xl font-bold text-gray-800">{workout.day}</h2>
              <p className="text-gray-600">{workout.title}</p>
            </div>
          </div>
          {!workoutStarted && <Button className="w-full mb-4" style={{ backgroundColor: '#15FF50', color: 'black' }} onClick={handleStartWorkout}>Iniciar Treino</Button>}
          <div className="space-y-3">
            {workout.exercises.map((exercise, index) => (
              <Card key={index} className="shadow-md">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-800">{exercise}</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleExerciseSwap(index)}
                      className="p-1 h-8 w-8"
                    >
                      <RotateCcw className="w-4 h-4 text-gray-500" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div><label className="text-sm text-gray-600">Séries</label><Input value="4" disabled className="mt-1" /></div>
                    <div><label className="text-sm text-gray-600">Repetições</label><Input type="number" disabled={!workoutStarted} value={workoutData[index]?.reps || ''} onChange={(e) => updateExerciseData(index, 'reps', e.target.value)} className="mt-1" /></div>
                    <div><label className="text-sm text-gray-600">Carga (kg)</label><Input type="number" disabled={!workoutStarted} value={workoutData[index]?.weight || ''} onChange={(e) => updateExerciseData(index, 'weight', e.target.value)} className="mt-1" /></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          {workoutStarted && <Button className="w-full mt-4" style={{ backgroundColor: '#15FF50', color: 'black' }} onClick={handleFinishWorkout}>Finalizar Treino</Button>}
        </div>
      );
    }

    switch (activeTab) {
      case 'treino':
        return (
          <div className="px-4 py-4 space-y-3">
            {/* Cards de Status */}
            <Card className="shadow-md"><CardContent className="p-4"><div className="flex items-center justify-between"><div className="flex items-center gap-3"><User className="w-6 h-6 text-blue-600" /><div><h3 className="font-semibold text-gray-800">Meu Peso Atual</h3>{isEditingWeight ? <div className="flex items-center gap-2 mt-1"><input type="number" value={tempWeight} onChange={(e) => setTempWeight(e.target.value)} className="w-20 px-2 py-1 border rounded text-sm" step="0.1" /><span className="text-sm text-gray-600">kg</span><Button size="sm" onClick={handleWeightSave}>Salvar</Button></div> : <p className="text-lg font-bold text-blue-600">{currentWeight} kg</p>}</div></div>{!isEditingWeight && <Button variant="outline" size="sm" onClick={() => setIsEditingWeight(true)}>Editar</Button>}</div></CardContent></Card>
            <Card className="shadow-md"><CardContent className="p-4"><div className="flex items-center gap-3"><Zap className="w-6 h-6 text-orange-600" /><div><h3 className="font-semibold text-gray-800">Metabolismo</h3><p className="text-lg font-bold text-orange-600">{bioData.metabolism} kcal</p></div></div></CardContent></Card>
            <Card className="shadow-md"><CardContent className="p-4"><div className="flex items-center gap-3"><Dumbbell className="w-6 h-6 text-green-600" /><div><h3 className="font-semibold text-gray-800">Massa Muscular</h3><p className="text-lg font-bold text-green-600">{bioData.muscleMass} kg</p></div></div></CardContent></Card>
            <Card className="shadow-md"><CardContent className="p-4"><div className="flex items-center gap-3"><TrendingUp className="w-6 h-6 text-purple-600" /><div><h3 className="font-semibold text-gray-800">Progresso Semanal</h3>{workoutHistory.length > 0 ? <p className="text-sm text-purple-600 font-semibold">{workoutHistory.length} treinos concluídos</p> : <p className="text-sm text-gray-500">Dados serão exibidos após os primeiros treinos</p>}</div></div></CardContent></Card>
            {/* Dashboard de Hidratação Avançado */}
            <Card className="shadow-md">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Droplets className="w-6 h-6 text-blue-500" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">Hidratação Diária</h3>
                    <p className="text-sm text-gray-600">
                      {waterCount} / {dailyWaterGoal} ml
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-500">
                      {Math.round(getWaterProgress())}%
                    </p>
                  </div>
                </div>
                
                {/* Barra de Progresso */}
                <div className="water-progress-bar">
                  <div 
                    className="water-progress-fill" 
                    style={{ width: `${getWaterProgress()}%` }}
                  />
                </div>
                
                {/* Botões de Adição Rápida */}
                <div className="flex gap-2 mt-3">
                  <button 
                    className="water-button flex-1"
                    onClick={() => addWater(250)}
                    disabled={waterCount >= dailyWaterGoal}
                  >
                    +250ml
                  </button>
                  <button 
                    className="water-button flex-1"
                    onClick={() => addWater(500)}
                    disabled={waterCount >= dailyWaterGoal}
                  >
                    +500ml
                  </button>
                  <button 
                    className="water-button flex-1"
                    onClick={() => addWater(750)}
                    disabled={waterCount >= dailyWaterGoal}
                  >
                    +750ml
                  </button>
                </div>
                
                {waterCount >= dailyWaterGoal && (
                  <p className="text-center text-green-600 font-semibold mt-2 text-sm">
                    🎉 Meta diária alcançada!
                  </p>
                )}
              </CardContent>
            </Card>
            
            {/* Card Cardio */}
            <Card className="shadow-md cursor-pointer" onClick={() => setCurrentView('cardio')} style={{ backgroundColor: '#FF9800' }}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Heart className="w-6 h-6 text-white" />
                  <div>
                    <h3 className="font-semibold text-white">Cardio</h3>
                    <p className="text-sm text-white opacity-90">Acompanhe suas atividades</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <h2 className="text-xl font-bold text-gray-800 mb-4 pt-4">Seus Treinos</h2>
            {Object.entries(workouts).map(([key, workout]) => (
              <Card key={key} className="shadow-md cursor-pointer" onClick={() => handleWorkoutSelect(key)} style={{ backgroundColor: completedWorkouts[key] ? '#9AFFAB' : 'white' }}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold text-gray-800">{workout.day}</h3>
                      <p className="text-gray-600">{workout.title} • {workout.exercises.length} exercícios</p>
                    </div>
                    {completedWorkouts[key] && <CheckCircle className="w-6 h-6 text-green-600" />}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );
      case 'nutricao':
        return (
          <div className="px-4 py-4 space-y-3">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Nutrição</h2>
            <div className="text-center mb-4"><p className="text-sm text-gray-600">Meta diária: <span className="font-semibold">2800 kcal</span></p></div>
            {Object.entries(nutrition).map(([key, meal]) => {
              const currentMeal = getCurrentMeal(key);
              const isCompleted = completedMeals[key];
              return (
                <Card 
                  key={key} 
                  className={`shadow-md ${isCompleted ? 'card-locked' : ''}`} 
                  style={{ backgroundColor: isCompleted ? '#FFE680' : '#FFE716' }}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-800">{currentMeal.title}</h3>
                        <p className="text-sm text-gray-600">{currentMeal.time}</p>
                      </div>
                      <Button 
                        size="sm" 
                        variant={isCompleted ? "secondary" : "default"} 
                        onClick={() => !isCompleted && handleMealComplete(key)} 
                        className={isCompleted ? "bg-green-600 text-white" : ""}
                        disabled={isCompleted}
                      >
                        {isCompleted ? <CheckCircle className="w-4 h-4" /> : "Concluído"}
                      </Button>
                    </div>
                    <div className="space-y-1 mb-3">
                      {currentMeal.foods.map((food, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => !isCompleted && handleFoodSwap(key, index)}
                              className="p-1 h-6 w-6"
                              disabled={isCompleted}
                            >
                              <RotateCcw className="w-3 h-3 text-gray-400" />
                            </Button>
                            <p className="text-sm text-gray-700">• {food}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-gray-600 bg-white bg-opacity-50 p-2 rounded">
                      <span>{currentMeal.macros.kcal} kcal</span>
                      <span>{currentMeal.macros.protein}g Proteína</span>
                      <span>{currentMeal.macros.carbs}g Carbo</span>
                      <span>{currentMeal.macros.fat}g Gordura</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        );
      case 'historico':
        const allHistory = [...workoutHistory, ...nutritionHistory, ...cardioHistory].sort((a, b) => new Date(b.date) - new Date(a.date));
        return (
          <div className="px-4 py-4 space-y-3">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Histórico</h2>
            {allHistory.length === 0 ? (
              <div className="text-center py-8"><History className="w-16 h-16 text-gray-300 mx-auto mb-4" /><p className="text-gray-500">Não há dados suficientes</p></div>
            ) : (
              <div className="space-y-3">
                {allHistory.map((record, index) => {
                  if (record.type === 'workout') {
                    return (
                      <Card 
                        key={`workout-${index}`} 
                        className="shadow-md cursor-pointer hover:shadow-lg transition-shadow" 
                        style={{ backgroundColor: '#15FF50' }}
                        onClick={() => handleWorkoutDetailsClick(record)}
                      >
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-semibold text-gray-800">{record.title}</h3>
                            <span className="text-xs text-gray-600">{record.date}</span>
                          </div>
                          <p className="text-sm text-gray-700 mb-2">{record.day}</p>
                          <div className="flex justify-between text-xs text-gray-600">
                            <span>{record.exercises} exercícios</span>
                            <span>{record.duration} min</span>
                            <span>{record.intensity}</span>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  } else if (record.type === 'nutrition') {
                    return <Card key={`nutrition-${index}`} className="shadow-md" style={{ backgroundColor: '#FFE716' }}><CardContent className="p-4"><div className="flex justify-between items-start mb-2"><h3 className="font-semibold text-gray-800">Nutrição Completa</h3><span className="text-xs text-gray-600">{record.date}</span></div><div className="flex justify-between text-xs text-gray-600"><span>{record.totalMacros.kcal} kcal</span><span>{record.totalMacros.protein}g Prot</span><span>{record.totalMacros.carbs}g Carbo</span><span>{record.totalMacros.fat}g Gord</span></div></CardContent></Card>;
                  } else if (record.type === 'cardio') {
                    return <Card key={`cardio-${index}`} className="shadow-md" style={{ backgroundColor: '#FF9800' }}><CardContent className="p-4"><div className="flex justify-between items-start mb-2"><h3 className="font-semibold text-white">{record.name}</h3><span className="text-xs text-white opacity-75">{record.date}</span></div><div className="flex justify-between text-xs text-white opacity-90"><span>{record.duration} min</span><span>{record.distance} km</span>{record.incline && <span>{record.incline}% inclinação</span>}</div></CardContent></Card>;
                  }
                  return null;
                })}
              </div>
            )}
          </div>
        );
      case 'progresso':
        const cardioProgressData = getCardioProgressData();
        const workoutProgressionData = getWorkoutProgressionAnalysis();
        return (
          <div className="px-4 py-4 space-y-3">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Progresso</h2>
            
            {/* Cards de Análise de Progressão de Treinos */}
            {workoutProgressionData.map((progression, index) => (
              <Card key={`progression-${index}`} className="shadow-md" style={{ backgroundColor: '#15FF50' }}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-gray-800">
                      Análise de Progressão: {progression.muscleGroup}
                    </h3>
                    <span className="text-xs text-gray-600">
                      {progression.latestDate} vs {progression.previousDate}
                    </span>
                  </div>
                  
                  {/* Resumo do Volume */}
                  <div className="bg-white bg-opacity-50 p-3 rounded mb-3">
                    <h4 className="font-medium text-gray-800 mb-2">Volume Total</h4>
                    <div className="flex justify-between items-center">
                      <div className="text-sm">
                        <span className="text-gray-600">Anterior: </span>
                        <span className="font-medium">{progression.analysis.volumeTotal.previous} kg</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-gray-600">Atual: </span>
                        <span className="font-medium">{progression.analysis.volumeTotal.current} kg</span>
                      </div>
                      <div className="text-sm">
                        <span className={`font-medium ${progression.analysis.volumeTotal.difference >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {progression.analysis.volumeTotal.difference >= 0 ? '↑' : '↓'} 
                          {Math.abs(progression.analysis.volumeTotal.difference)} kg 
                          ({progression.analysis.volumeTotal.percentage.toFixed(1)}%)
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Destaques de Performance */}
                  {progression.analysis.exerciseProgressions.length > 0 && (
                    <div className="bg-white bg-opacity-50 p-3 rounded">
                      <h4 className="font-medium text-gray-800 mb-2">🏆 Recordes Pessoais</h4>
                      <div className="space-y-1">
                        {progression.analysis.exerciseProgressions.slice(0, 3).map((exercise, idx) => (
                          <div key={idx} className="text-xs text-gray-700">
                            <span className="font-medium">{exercise.exercise}:</span> 
                            <span className="text-green-600 ml-1">
                              {exercise.previousWeight}kg → {exercise.currentWeight}kg 
                              (+{exercise.improvement}kg)
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
            
            {/* Cards de Progresso de Cardio */}
            {Object.entries(cardioProgressData).map(([type, data]) => (
              <Card key={type} className="shadow-md cursor-pointer" style={{ backgroundColor: data.color }}>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-white mb-2">{data.name}</h3>
                  <div className="grid grid-cols-3 gap-2 text-xs text-white opacity-90">
                    <div>
                      <p className="font-medium">{data.sessions}</p>
                      <p>sessões</p>
                    </div>
                    <div>
                      <p className="font-medium">{data.totalDistance.toFixed(1)} km</p>
                      <p>total</p>
                    </div>
                    <div>
                      <p className="font-medium">{data.avgDistance.toFixed(1)} km</p>
                      <p>média</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {Object.keys(cardioProgressData).length === 0 && (
              <div className="text-center py-8"><BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" /><p className="text-gray-500">Não há dados suficientes</p></div>
            )}
          </div>
        );
      case 'perfil':
        return (
          <div className="px-4 py-4 space-y-3">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Perfil</h2>
            <Card className="shadow-md" style={{ backgroundColor: '#FF492D', color: 'white' }}><CardContent className="p-4"><h3 className="font-semibold mb-3">Composição Corporal</h3><div className="grid grid-cols-2 gap-3 text-sm"><div><p className="opacity-90">Peso Corporal</p><p className="font-bold">{bioData.weight} kg</p></div><div><p className="opacity-90">Massa Muscular</p><p className="font-bold">{bioData.muscleMass} kg</p></div><div><p className="opacity-90">Massa Muscular Esquelética</p><p className="font-bold">{bioData.skeletalMuscle} kg</p></div><div><p className="opacity-90">Percentual de Gordura</p><p className="font-bold">{bioData.bodyFat}%</p></div><div><p className="opacity-90">Peso da Gordura</p><p className="font-bold">{bioData.fatMass} kg</p></div><div><p className="opacity-90">Água Corporal</p><p className="font-bold">{bioData.water}% ({bioData.waterKg} kg)</p></div><div><p className="opacity-90">Massa Óssea</p><p className="font-bold">{bioData.boneMass} kg</p></div><div><p className="opacity-90">Altura</p><p className="font-bold">{bioData.height} cm</p></div></div></CardContent></Card>
            <Card className="shadow-md" style={{ backgroundColor: '#FF492D', color: 'white' }}><CardContent className="p-4"><h3 className="font-semibold mb-3">Métricas e Saúde</h3><div className="grid grid-cols-2 gap-3 text-sm"><div><p className="opacity-90">IMC</p><p className="font-bold">{bioData.bmi}</p></div><div><p className="opacity-90">Metabolismo Basal</p><p className="font-bold">{bioData.metabolism} kcal</p></div><div><p className="opacity-90">Gordura Visceral</p><p className="font-bold">{bioData.visceralFat}</p></div><div><p className="opacity-90">Idade Metabólica</p><p className="font-bold">{bioData.metabolicAge} anos</p></div><div><p className="opacity-90">Percentual de Proteína</p><p className="font-bold">{bioData.protein}%</p></div><div><p className="opacity-90">LBM (Massa Magra)</p><p className="font-bold">{bioData.lbm} kg</p></div><div><p className="opacity-90">Idade Real</p><p className="font-bold">{bioData.realAge} anos</p></div><div><p className="opacity-90">% Massa Muscular Esquelética</p><p className="font-bold">{bioData.skeletalMusclePercent}%</p></div></div></CardContent></Card>
            <Button 
              className="w-full mt-4" 
              variant="outline"
              onClick={handleBioScan}
              disabled={isProcessingBio}
            >
              {isProcessingBio ? (
                <div className="flex items-center gap-2">
                  <div className="loading-spinner"></div>
                  Analisando...
                </div>
              ) : (
                'Atualizar Bioimpedância'
              )}
            </Button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentView === 'main' && (
        <div className="sticky top-0 z-20 bg-white shadow-sm">
          <div className="px-6 py-4 text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <img src={iconImage} alt="MyJourney" className="w-8 h-8" />
              <h1 className="text-2xl font-bold text-gray-800">MyJourney</h1>
            </div>
            <p className="text-sm text-gray-600">Cada dia, um novo progresso.</p>
          </div>
          <div className="border-b border-gray-200 px-4 py-2">
            <div className="flex justify-around">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                      isActive ? 'text-white' : 'text-gray-500'
                    }`}
                    style={{ backgroundColor: isActive ? tab.color : 'transparent' }}
                  >
                    <Icon className="w-5 h-5 mb-1" />
                    <span className="text-xs font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {renderContent()}

      {/* Modal de Cardio */}
      {showCardioModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold mb-4 text-center">
              {selectedCardioType && cardioTypes[selectedCardioType].name}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Duração (min) *</label>
                <Input
                  type="number"
                  value={cardioData.duration}
                  onChange={(e) => setCardioData(prev => ({ ...prev, duration: e.target.value }))}
                  placeholder="Ex: 30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Distância (km) *</label>
                <Input
                  type="number"
                  step="0.1"
                  value={cardioData.distance}
                  onChange={(e) => setCardioData(prev => ({ ...prev, distance: e.target.value }))}
                  placeholder="Ex: 5.2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {selectedCardioType === 'bike_ergometrica' ? 'Nível de Resistência' : 'Inclinação (%)'}
                </label>
                <Input
                  type="number"
                  value={cardioData.incline}
                  onChange={(e) => setCardioData(prev => ({ ...prev, incline: e.target.value }))}
                  placeholder={selectedCardioType === 'bike_ergometrica' ? "Ex: 5" : "Ex: 3"}
                />
              </div>
              <div className="flex gap-3 pt-4">
                <Button variant="outline" className="flex-1" onClick={() => setShowCardioModal(false)}>
                  Cancelar
                </Button>
                <Button className="flex-1" onClick={handleCardioSave}>
                  Salvar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Troca de Exercícios */}
      {showExerciseModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full max-h-96">
            <h3 className="text-lg font-semibold mb-4 text-center">Escolha um exercício substituto</h3>
            <div className="max-h-64 overflow-y-auto space-y-2">
              {getAvailableExercises().map((exercise, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full text-left justify-start h-auto p-3"
                  onClick={() => handleExerciseSelect(exercise)}
                >
                  <span className="text-sm">{exercise}</span>
                </Button>
              ))}
            </div>
            <div className="flex gap-3 pt-4">
              <Button variant="outline" className="flex-1" onClick={() => setShowExerciseModal(false)}>
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Categorias de Alimentos */}
      {showFoodModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full max-h-96">
            <h3 className="text-lg font-semibold mb-4 text-center">Escolha uma categoria</h3>
            <div className="max-h-64 overflow-y-auto space-y-2">
              {getAvailableFoodCategories().map((category, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full text-left justify-start h-auto p-3"
                  onClick={() => handleFoodCategorySelect(category.key)}
                >
                  <span className="text-sm">{category.name}</span>
                </Button>
              ))}
            </div>
            <div className="flex gap-3 pt-4">
              <Button variant="outline" className="flex-1" onClick={() => setShowFoodModal(false)}>
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Subcategorias/Alimentos */}
      {showFoodSubcategoryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full max-h-96">
            <h3 className="text-lg font-semibold mb-4 text-center">
              {selectedFoodCategory?.category === 'leguminosas' ? 'Escolha um alimento' : 'Escolha uma subcategoria'}
            </h3>
            <div className="max-h-64 overflow-y-auto space-y-2">
              {selectedFoodCategory?.category === 'leguminosas' ? (
                getAvailableFoods().map((food, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full text-left justify-start h-auto p-3"
                    onClick={() => handleFoodSelect(food)}
                  >
                    <span className="text-sm">{food}</span>
                  </Button>
                ))
              ) : selectedFoodCategory?.subcategory ? (
                getAvailableFoods().map((food, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full text-left justify-start h-auto p-3"
                    onClick={() => handleFoodSelect(food)}
                  >
                    <span className="text-sm">{food}</span>
                  </Button>
                ))
              ) : (
                getAvailableFoodSubcategories().map((subcategory, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full text-left justify-start h-auto p-3"
                    onClick={() => setSelectedFoodCategory(prev => ({ ...prev, subcategory: subcategory.key }))}
                  >
                    <span className="text-sm">{subcategory.name}</span>
                  </Button>
                ))
              )}
            </div>
            <div className="flex gap-3 pt-4">
              <Button variant="outline" className="flex-1" onClick={() => {
                setShowFoodSubcategoryModal(false);
                setSelectedFoodCategory(null);
              }}>
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Detalhes do Treino */}
      {showWorkoutDetails && selectedWorkoutDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full max-h-96">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Detalhes do Treino</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowWorkoutDetails(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-800">{selectedWorkoutDetails.title}</h4>
                <p className="text-sm text-gray-600">{selectedWorkoutDetails.date} - {selectedWorkoutDetails.day}</p>
              </div>
              
              <div>
                <h5 className="font-medium text-gray-700 mb-2">Exercícios Realizados:</h5>
                <div className="max-h-48 overflow-y-auto space-y-3">
                  {selectedWorkoutDetails.exerciseDetails && selectedWorkoutDetails.exerciseDetails.map((exercise, index) => (
                    <div key={index} className="bg-gray-50 p-3 rounded">
                      <h6 className="font-medium text-gray-800 mb-1">{exercise.name}</h6>
                      <div className="space-y-1">
                        {exercise.sets && exercise.sets.map((set, setIndex) => (
                          <p key={setIndex} className="text-xs text-gray-600">
                            Série {setIndex + 1}: {set.weight}kg - {set.reps} reps
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 pt-2 border-t">
                <div className="text-center">
                  <p className="text-xs text-gray-500">Volume Total</p>
                  <p className="font-semibold">{selectedWorkoutDetails.totalVolume || 'N/A'}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500">Duração</p>
                  <p className="font-semibold">{selectedWorkoutDetails.duration} min</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500">Intensidade</p>
                  <p className="font-semibold">{selectedWorkoutDetails.intensity}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Classificação do Treino */}
      {showWorkoutClassification && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold mb-4 text-center">Como você classificaria este treino?</h3>
            <div className="space-y-3">
              <Button className="w-full" variant="outline" onClick={() => handleWorkoutClassification('Leve')}>Leve</Button>
              <Button className="w-full" variant="outline" onClick={() => handleWorkoutClassification('Moderado')}>Moderado</Button>
              <Button className="w-full" variant="outline" onClick={() => handleWorkoutClassification('Intenso')}>Intenso</Button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Confirmação da Bioimpedância */}
      {showBioConfirmation && (
        <div className="modal-overlay">
          <div className="modal-content bg-white rounded-lg p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Análise Concluída! Verifique os Dados</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowBioConfirmation(false)}
                className="p-1"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Peso (kg)</label>
                  <Input
                    type="number"
                    step="0.1"
                    value={extractedBioData.weight || ''}
                    onChange={(e) => setExtractedBioData(prev => ({ ...prev, weight: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">% Gordura</label>
                  <Input
                    type="number"
                    step="0.1"
                    value={extractedBioData.bodyFat || ''}
                    onChange={(e) => setExtractedBioData(prev => ({ ...prev, bodyFat: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Massa Muscular (kg)</label>
                  <Input
                    type="number"
                    step="0.1"
                    value={extractedBioData.muscleMass || ''}
                    onChange={(e) => setExtractedBioData(prev => ({ ...prev, muscleMass: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Metabolismo (kcal)</label>
                  <Input
                    type="number"
                    value={extractedBioData.metabolism || ''}
                    onChange={(e) => setExtractedBioData(prev => ({ ...prev, metabolism: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">IMC</label>
                  <Input
                    type="number"
                    step="0.1"
                    value={extractedBioData.bmi || ''}
                    onChange={(e) => setExtractedBioData(prev => ({ ...prev, bmi: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gordura Visceral</label>
                  <Input
                    type="number"
                    step="0.1"
                    value={extractedBioData.visceralFat || ''}
                    onChange={(e) => setExtractedBioData(prev => ({ ...prev, visceralFat: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">% Água</label>
                  <Input
                    type="number"
                    step="0.1"
                    value={extractedBioData.water || ''}
                    onChange={(e) => setExtractedBioData(prev => ({ ...prev, water: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Idade Metabólica</label>
                  <Input
                    type="number"
                    value={extractedBioData.metabolicAge || ''}
                    onChange={(e) => setExtractedBioData(prev => ({ ...prev, metabolicAge: e.target.value }))}
                  />
                </div>
              </div>
              
              <Button 
                className="w-full mt-6" 
                onClick={handleBioConfirmation}
                style={{ backgroundColor: '#FF492D', color: 'white' }}
              >
                SALVAR E ATUALIZAR DADOS
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
