"""
Machine Learning Integration Services
AI-powered features for symptom analysis and recommendations
"""

import asyncio
import numpy as np
import pandas as pd
from typing import List, Dict, Any, Optional, Tuple
from datetime import datetime, timedelta
import logging
from dataclasses import dataclass
from enum import Enum
import json
import pickle
from pathlib import Path

# Import ML models from model package
try:
    from model.ml_models import SymptomAnalyzer, RemedyRecommender, HealthPredictor
    from model.ml_models import SymptomAnalysisResult, RemedyRecommendation
except ImportError:
    # Fallback implementations if models not available
    class SymptomAnalyzer:
        def __init__(self): self.is_trained = False
        async def analyze_symptoms(self, symptoms): return None
    
    class RemedyRecommender:
        def __init__(self): self.is_trained = False
        async def recommend_remedies(self, symptoms, top_k=5): return []
    
    class HealthPredictor:
        def __init__(self): self.is_trained = False
        async def predict_health_risk(self, user_data): return {}

logger = logging.getLogger(__name__)

class AnalysisType(Enum):
    """Types of analysis available"""
    SYMPTOM_ANALYSIS = "symptom_analysis"
    REMEDY_RECOMMENDATION = "remedy_recommendation"
    HEALTH_RISK_ASSESSMENT = "health_risk_assessment"
    PREDICTIVE_ANALYSIS = "predictive_analysis"

@dataclass
class AnalysisRequest:
    """Request structure for ML analysis"""
    user_id: Optional[int]
    analysis_type: AnalysisType
    input_data: Dict[str, Any]
    language: str = "en"
    priority: str = "normal"

@dataclass
class AnalysisResponse:
    """Response structure for ML analysis"""
    success: bool
    analysis_type: AnalysisType
    results: Optional[Dict[str, Any]]
    confidence_score: Optional[float]
    processing_time: float
    error: Optional[str] = None
    metadata: Optional[Dict[str, Any]] = None

class MLService:
    """Main machine learning service"""
    
    def __init__(self):
        self.symptom_analyzer = SymptomAnalyzer()
        self.remedy_recommender = RemedyRecommender()
        self.health_predictor = HealthPredictor()
        self.model_cache_dir = Path("cache/models")
        self.model_cache_dir.mkdir(parents=True, exist_ok=True)
        self._load_models()
    
    def _load_models(self):
        """Load pre-trained models"""
        try:
            # Try to load cached models
            symptom_model_path = self.model_cache_dir / "symptom_analyzer.pkl"
            if symptom_model_path.exists():
                self.symptom_analyzer.load_model(str(symptom_model_path))
                logger.info("Symptom analyzer model loaded from cache")
            
            # Initialize other models as needed
            logger.info("ML service initialized")
            
        except Exception as e:
            logger.error(f"Error loading models: {str(e)}")
            # Continue with untrained models (will use fallback logic)
    
    async def analyze_symptoms(
        self, 
        symptoms: List[str], 
        user_id: Optional[int] = None,
        language: str = "en"
    ) -> AnalysisResponse:
        """Analyze symptoms and provide predictions"""
        start_time = datetime.now()
        
        try:
            if not self.symptom_analyzer.is_trained:
                # Use fallback analysis
                result = await self._fallback_symptom_analysis(symptoms, language)
            else:
                # Use trained model
                result = self.symptom_analyzer.analyze_symptoms(symptoms)
            
            processing_time = (datetime.now() - start_time).total_seconds()
            
            return AnalysisResponse(
                success=True,
                analysis_type=AnalysisType.SYMPTOM_ANALYSIS,
                results={
                    "predicted_conditions": result.predicted_conditions,
                    "confidence_scores": result.confidence_scores,
                    "recommended_remedies": result.recommended_remedies,
                    "severity_level": result.severity_level,
                    "urgency_level": result.urgency_level,
                    "explanations": result.explanations
                },
                confidence_score=max(result.confidence_scores) if result.confidence_scores else 0.0,
                processing_time=processing_time,
                metadata={
                    "user_id": user_id,
                    "symptoms_count": len(symptoms),
                    "language": language,
                    "model_trained": self.symptom_analyzer.is_trained
                }
            )
            
        except Exception as e:
            logger.error(f"Error in symptom analysis: {str(e)}")
            processing_time = (datetime.now() - start_time).total_seconds()
            
            return AnalysisResponse(
                success=False,
                analysis_type=AnalysisType.SYMPTOM_ANALYSIS,
                results=None,
                confidence_score=0.0,
                processing_time=processing_time,
                error=str(e)
            )
    
    async def recommend_remedies(
        self, 
        symptoms: List[str], 
        user_preferences: Optional[Dict[str, Any]] = None,
        top_k: int = 5,
        language: str = "en"
    ) -> AnalysisResponse:
        """Recommend remedies based on symptoms"""
        start_time = datetime.now()
        
        try:
            if not self.remedy_recommender.is_trained:
                # Use fallback recommendation
                recommendations = await self._fallback_remedy_recommendation(symptoms, top_k, language)
            else:
                # Use trained model
                recommendations = self.remedy_recommender.recommend_remedies(symptoms, top_k)
            
            # Convert recommendations to dict format
            results = []
            for rec in recommendations:
                results.append({
                    "remedy_name": rec.remedy_name,
                    "confidence_score": rec.confidence_score,
                    "reasons": rec.reasons,
                    "dosage_suggestion": rec.dosage_suggestion,
                    "warnings": rec.warnings,
                    "alternative_remedies": rec.alternative_remedies
                })
            
            processing_time = (datetime.now() - start_time).total_seconds()
            
            return AnalysisResponse(
                success=True,
                analysis_type=AnalysisType.REMEDY_RECOMMENDATION,
                results={"recommendations": results},
                confidence_score=np.mean([r["confidence_score"] for r in results]) if results else 0.0,
                processing_time=processing_time,
                metadata={
                    "symptoms_count": len(symptoms),
                    "top_k": top_k,
                    "language": language,
                    "model_trained": self.remedy_recommender.is_trained
                }
            )
            
        except Exception as e:
            logger.error(f"Error in remedy recommendation: {str(e)}")
            processing_time = (datetime.now() - start_time).total_seconds()
            
            return AnalysisResponse(
                success=False,
                analysis_type=AnalysisType.REMEDY_RECOMMENDATION,
                results=None,
                confidence_score=0.0,
                processing_time=processing_time,
                error=str(e)
            )
    
    async def assess_health_risk(
        self, 
        user_data: Dict[str, Any],
        user_id: Optional[int] = None
    ) -> AnalysisResponse:
        """Assess health risks based on user data"""
        start_time = datetime.now()
        
        try:
            if not self.health_predictor.is_trained:
                # Use fallback risk assessment
                risk_assessment = await self._fallback_health_risk_assessment(user_data)
            else:
                # Use trained model
                risk_assessment = self.health_predictor.predict_health_risk(user_data)
            
            processing_time = (datetime.now() - start_time).total_seconds()
            
            return AnalysisResponse(
                success=True,
                analysis_type=AnalysisType.HEALTH_RISK_ASSESSMENT,
                results=risk_assessment,
                confidence_score=0.8,  # Default confidence for risk assessment
                processing_time=processing_time,
                metadata={
                    "user_id": user_id,
                    "assessment_date": datetime.now().isoformat(),
                    "model_trained": self.health_predictor.is_trained
                }
            )
            
        except Exception as e:
            logger.error(f"Error in health risk assessment: {str(e)}")
            processing_time = (datetime.now() - start_time).total_seconds()
            
            return AnalysisResponse(
                success=False,
                analysis_type=AnalysisType.HEALTH_RISK_ASSESSMENT,
                results=None,
                confidence_score=0.0,
                processing_time=processing_time,
                error=str(e)
            )
    
    async def get_predictive_insights(
        self,
        user_id: int,
        time_range: int = 30,  # days
        analysis_types: List[AnalysisType] = None
    ) -> AnalysisResponse:
        """Get predictive insights for user"""
        start_time = datetime.now()
        
        try:
            if analysis_types is None:
                analysis_types = [
                    AnalysisType.SYMPTOM_ANALYSIS,
                    AnalysisType.REMEDY_RECOMMENDATION,
                    AnalysisType.HEALTH_RISK_ASSESSMENT
                ]
            
            insights = {}
            
            # Get user historical data (mock implementation)
            user_history = await self._get_user_history(user_id, time_range)
            
            for analysis_type in analysis_types:
                if analysis_type == AnalysisType.SYMPTOM_ANALYSIS:
                    insights["symptom_trends"] = await self._analyze_symptom_trends(user_history)
                elif analysis_type == AnalysisType.REMEDY_RECOMMENDATION:
                    insights["remedy_effectiveness"] = await self._analyze_remedy_effectiveness(user_history)
                elif analysis_type == AnalysisType.HEALTH_RISK_ASSESSMENT:
                    insights["risk_trends"] = await self._analyze_risk_trends(user_history)
            
            processing_time = (datetime.now() - start_time).total_seconds()
            
            return AnalysisResponse(
                success=True,
                analysis_type=AnalysisType.PREDICTIVE_ANALYSIS,
                results=insights,
                confidence_score=0.75,
                processing_time=processing_time,
                metadata={
                    "user_id": user_id,
                    "time_range_days": time_range,
                    "analysis_types": [t.value for t in analysis_types]
                }
            )
            
        except Exception as e:
            logger.error(f"Error in predictive insights: {str(e)}")
            processing_time = (datetime.now() - start_time).total_seconds()
            
            return AnalysisResponse(
                success=False,
                analysis_type=AnalysisType.PREDICTIVE_ANALYSIS,
                results=None,
                confidence_score=0.0,
                processing_time=processing_time,
                error=str(e)
            )
    
    # Fallback methods when models are not trained
    async def _fallback_symptom_analysis(self, symptoms: List[str], language: str) -> SymptomAnalysisResult:
        """Fallback symptom analysis using rule-based logic"""
        # Simple rule-based analysis
        condition_mapping = {
            "fever": ["Common Cold", "Flu", "Infection"],
            "cough": ["Common Cold", "Flu", "Respiratory Infection"],
            "headache": ["Migraine", "Tension Headache", "Sinusitis"],
            "nausea": ["Food Poisoning", "Motion Sickness", "Indigestion"],
            "pain": ["Injury", "Inflammation", "Muscle Strain"]
        }
        
        predicted_conditions = []
        confidence_scores = []
        
        for symptom in symptoms:
            symptom_lower = symptom.lower()
            for key, conditions in condition_mapping.items():
                if key in symptom_lower:
                    predicted_conditions.extend(conditions)
                    confidence_scores.extend([0.6] * len(conditions))
        
        # Remove duplicates and get unique conditions
        unique_conditions = list(set(predicted_conditions))
        unique_scores = [0.6] * len(unique_conditions)
        
        # Determine severity
        severe_symptoms = ["chest pain", "difficulty breathing", "severe headache"]
        severity = "severe" if any(symptom in symptoms for symptom in severe_symptoms) else "mild"
        
        # Determine urgency
        urgent_symptoms = ["chest pain", "difficulty breathing", "bleeding"]
        urgency = "urgent" if any(symptom in symptoms for symptom in urgent_symptoms) else "low"
        
        # Generate explanations
        explanations = [f"Based on your symptoms: {', '.join(symptoms)}"]
        
        # Recommended remedies
        remedies = ["Ginger", "Honey", "Rest", "Hydration"]
        
        return SymptomAnalysisResult(
            predicted_conditions=unique_conditions,
            confidence_scores=unique_scores,
            recommended_remedies=remedies,
            severity_level=severity,
            urgency_level=urgency,
            explanations=explanations
        )
    
    async def _fallback_remedy_recommendation(
        self, symptoms: List[str], top_k: int, language: str
    ) -> List[RemedyRecommendation]:
        """Fallback remedy recommendation using rule-based logic"""
        remedy_mapping = {
            "nausea": ["Ginger", "Peppermint", "Chamomile"],
            "headache": ["Peppermint", "Lavender", "Feverfew"],
            "cough": ["Honey", "Ginger", "Eucalyptus"],
            "fever": ["Willow Bark", "Elderberry", "Ginger"],
            "pain": ["Turmeric", "Ginger", "Clove"],
            "anxiety": ["Lavender", "Chamomile", "Valerian"]
        }
        
        recommended_remedies = []
        
        for symptom in symptoms:
            symptom_lower = symptom.lower()
            for key, remedies in remedy_mapping.items():
                if key in symptom_lower:
                    for remedy in remedies[:top_k]:
                        if remedy not in [r.remedy_name for r in recommended_remedies]:
                            recommended_remedies.append(RemedyRecommendation(
                                remedy_name=remedy,
                                confidence_score=0.7,
                                reasons=[f"Traditionally used for {key}"],
                                dosage_suggestion="Follow package instructions",
                                warnings=["Consult healthcare provider if symptoms persist"],
                                alternative_remedies=[]
                            ))
        
        return recommended_remedies[:top_k]
    
    async def _fallback_health_risk_assessment(self, user_data: Dict[str, Any]) -> Dict[str, Any]:
        """Fallback health risk assessment using rule-based logic"""
        risk_factors = {
            "age": {"high": 65, "moderate": 45},
            "bmi": {"high": 30, "moderate": 25},
            "smoking": True,
            "sedentary": False
        }
        
        risks = {}
        
        # Age-related risks
        age = user_data.get("age", 30)
        if age >= risk_factors["age"]["high"]:
            risks["cardiovascular"] = {"probability": 0.7, "level": "high"}
            risks["diabetes"] = {"probability": 0.5, "level": "moderate"}
        elif age >= risk_factors["age"]["moderate"]:
            risks["cardiovascular"] = {"probability": 0.4, "level": "moderate"}
        
        # BMI-related risks
        height = user_data.get("height", 170)  # cm
        weight = user_data.get("weight", 70)  # kg
        bmi = weight / ((height / 100) ** 2)
        
        if bmi >= risk_factors["bmi"]["high"]:
            risks["obesity"] = {"probability": 0.8, "level": "high"}
            risks["diabetes"] = {"probability": 0.6, "level": "moderate"}
        elif bmi >= risk_factors["bmi"]["moderate"]:
            risks["obesity"] = {"probability": 0.4, "level": "moderate"}
        
        # Smoking risk
        if user_data.get("smokes", False):
            risks["respiratory"] = {"probability": 0.8, "level": "high"}
            risks["cardiovascular"] = {"probability": 0.7, "level": "high"}
        
        return risks
    
    async def _get_user_history(self, user_id: int, days: int) -> Dict[str, Any]:
        """Get user historical data (mock implementation)"""
        # In a real implementation, query database
        return {
            "symptom_history": [
                {"date": "2024-01-01", "symptoms": ["headache", "nausea"]},
                {"date": "2024-01-15", "symptoms": ["fever", "cough"]},
                {"date": "2024-02-01", "symptoms": ["fatigue", "insomnia"]}
            ],
            "remedy_usage": [
                {"date": "2024-01-01", "remedy": "Ginger", "effective": True},
                {"date": "2024-01-15", "remedy": "Honey", "effective": True},
                {"date": "2024-02-01", "remedy": "Lavender", "effective": False}
            ],
            "appointments": [
                {"date": "2024-01-10", "type": "checkup", "outcome": "normal"},
                {"date": "2024-01-25", "type": "followup", "outcome": "improved"}
            ]
        }
    
    async def _analyze_symptom_trends(self, history: Dict[str, Any]) -> Dict[str, Any]:
        """Analyze symptom trends over time"""
        symptom_counts = {}
        
        for entry in history.get("symptom_history", []):
            for symptom in entry["symptoms"]:
                symptom_counts[symptom] = symptom_counts.get(symptom, 0) + 1
        
        return {
            "most_common_symptoms": sorted(symptom_counts.items(), key=lambda x: x[1], reverse=True),
            "symptom_frequency": symptom_counts,
            "trend_analysis": "Symptoms appear to be seasonal"
        }
    
    async def _analyze_remedy_effectiveness(self, history: Dict[str, Any]) -> Dict[str, Any]:
        """Analyze remedy effectiveness"""
        remedy_stats = {}
        
        for entry in history.get("remedy_usage", []):
            remedy = entry["remedy"]
            effective = entry["effective"]
            
            if remedy not in remedy_stats:
                remedy_stats[remedy] = {"total": 0, "effective": 0}
            
            remedy_stats[remedy]["total"] += 1
            if effective:
                remedy_stats[remedy]["effective"] += 1
        
        # Calculate effectiveness rates
        for remedy in remedy_stats:
            stats = remedy_stats[remedy]
            remedy_stats[remedy]["effectiveness_rate"] = stats["effective"] / stats["total"]
        
        return {
            "remedy_effectiveness": remedy_stats,
            "most_effective_remedies": sorted(
                remedy_stats.items(), 
                key=lambda x: x[1]["effectiveness_rate"], 
                reverse=True
            )
        }
    
    async def _analyze_risk_trends(self, history: Dict[str, Any]) -> Dict[str, Any]:
        """Analyze health risk trends"""
        # Mock risk trend analysis
        return {
            "overall_risk_trend": "stable",
            "risk_factors": ["age", "sedentary lifestyle"],
            "recommendations": ["Increase physical activity", "Regular checkups"]
        }

class RecommendationEngine:
    """Advanced recommendation engine"""
    
    def __init__(self):
        self.ml_service = MLService()
        self.user_profiles = {}
        self.recommendation_cache = {}
    
    async def get_personalized_recommendations(
        self, 
        user_id: int, 
        context: Dict[str, Any]
    ) -> AnalysisResponse:
        """Get personalized recommendations for user"""
        try:
            # Get user profile
            user_profile = await self._get_user_profile(user_id)
            
            # Get context-based recommendations
            recommendations = []
            
            # Health recommendations
            if context.get("symptoms"):
                symptom_result = await self.ml_service.analyze_symptoms(
                    context["symptoms"], user_id
                )
                if symptom_result.success:
                    recommendations.extend(symptom_result.results["recommended_remedies"])
            
            # Lifestyle recommendations
            lifestyle_recs = await self._get_lifestyle_recommendations(user_profile, context)
            recommendations.extend(lifestyle_recs)
            
            # Preventive recommendations
            preventive_recs = await self._get_preventive_recommendations(user_profile, context)
            recommendations.extend(preventive_recs)
            
            return AnalysisResponse(
                success=True,
                analysis_type=AnalysisType.REMEDY_RECOMMENDATION,
                results={"recommendations": recommendations},
                confidence_score=0.8,
                processing_time=0.1,
                metadata={
                    "user_id": user_id,
                    "recommendation_count": len(recommendations),
                    "personalized": True
                }
            )
            
        except Exception as e:
            logger.error(f"Error in personalized recommendations: {str(e)}")
            return AnalysisResponse(
                success=False,
                analysis_type=AnalysisType.REMEDY_RECOMMENDATION,
                results=None,
                confidence_score=0.0,
                processing_time=0.1,
                error=str(e)
            )
    
    async def _get_user_profile(self, user_id: int) -> Dict[str, Any]:
        """Get user profile data"""
        # In a real implementation, query database
        return {
            "age": 35,
            "gender": "female",
            "location": "Addis Ababa",
            "preferences": {
                "language": "en",
                "remedy_types": ["herbal", "traditional"],
                "avoidances": ["alcohol"]
            },
            "health_history": {
                "conditions": ["occasional headaches"],
                "allergies": ["pollen"],
                "medications": []
            }
        }
    
    async def _get_lifestyle_recommendations(
        self, profile: Dict[str, Any], context: Dict[str, Any]
    ) -> List[str]:
        """Get lifestyle-based recommendations"""
        recommendations = []
        
        age = profile.get("age", 30)
        if age > 40:
            recommendations.append("Regular cardiovascular exercise")
            recommendations.append("Annual health checkups")
        
        if context.get("season") == "winter":
            recommendations.append("Increase vitamin C intake")
            recommendations.append("Stay hydrated")
        
        return recommendations
    
    async def _get_preventive_recommendations(
        self, profile: Dict[str, Any], context: Dict[str, Any]
    ) -> List[str]:
        """Get preventive health recommendations"""
        recommendations = []
        
        recommendations.append("Maintain balanced diet")
        recommendations.append("Get adequate sleep")
        recommendations.append("Practice stress management")
        
        return recommendations

# Global ML service instance
ml_service = MLService()
recommendation_engine = RecommendationEngine()
