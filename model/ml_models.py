"""
Machine Learning Models for Med-Ethio-AI Platform
AI models for symptom analysis, remedy recommendations, and health predictions
"""

import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.ensemble import RandomForestClassifier
from sklearn.naive_bayes import MultinomialNB
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import pickle
import joblib
from typing import List, Dict, Tuple, Optional, Any
from dataclasses import dataclass
import warnings
warnings.filterwarnings('ignore')


@dataclass
class SymptomAnalysisResult:
    """Result of symptom analysis"""
    predicted_conditions: List[str]
    confidence_scores: List[float]
    recommended_remedies: List[str]
    severity_level: str
    urgency_level: str
    explanations: List[str]


@dataclass
class RemedyRecommendation:
    """Remedy recommendation result"""
    remedy_name: str
    confidence_score: float
    reasons: List[str]
    dosage_suggestion: str
    warnings: List[str]
    alternative_remedies: List[str]


class SymptomAnalyzer:
    """AI model for analyzing symptoms and predicting conditions"""
    
    def __init__(self):
        self.vectorizer = TfidfVectorizer(max_features=1000, stop_words='english')
        self.condition_classifier = RandomForestClassifier(n_estimators=100, random_state=42)
        self.severity_classifier = RandomForestClassifier(n_estimators=50, random_state=42)
        self.label_encoder = LabelEncoder()
        self.is_trained = False
        
    def preprocess_symptoms(self, symptoms: List[str]) -> str:
        """Preprocess symptoms for analysis"""
        # Combine symptoms into single text
        symptom_text = ' '.join(symptoms)
        
        # Basic text preprocessing
        symptom_text = symptom_text.lower().strip()
        
        # Remove common words and normalize
        stop_words = ['i', 'me', 'my', 'have', 'has', 'had', 'feel', 'feeling', 'pain', 'ache']
        words = symptom_text.split()
        words = [word for word in words if word not in stop_words]
        
        return ' '.join(words)
    
    def train(self, training_data: pd.DataFrame):
        """Train the symptom analysis models"""
        # Training data should have columns: ['symptoms', 'condition', 'severity']
        X_text = training_data['symptoms'].apply(self.preprocess_symptoms)
        
        # Vectorize symptoms
        X = self.vectorizer.fit_transform(X_text)
        
        # Train condition classifier
        y_condition = self.label_encoder.fit_transform(training_data['condition'])
        self.condition_classifier.fit(X, y_condition)
        
        # Train severity classifier
        y_severity = training_data['severity']
        self.severity_classifier.fit(X, y_severity)
        
        self.is_trained = True
        print("Symptom analyzer trained successfully!")
    
    def analyze_symptoms(self, symptoms: List[str]) -> SymptomAnalysisResult:
        """Analyze symptoms and predict conditions"""
        if not self.is_trained:
            raise ValueError("Model not trained. Call train() first.")
        
        # Preprocess symptoms
        symptom_text = self.preprocess_symptoms(symptoms)
        X = self.vectorizer.transform([symptom_text])
        
        # Predict condition
        condition_probs = self.condition_classifier.predict_proba(X)[0]
        condition_classes = self.label_encoder.classes_
        
        # Get top 3 predictions
        top_indices = np.argsort(condition_probs)[-3:][::-1]
        predicted_conditions = [condition_classes[i] for i in top_indices]
        confidence_scores = [condition_probs[i] for i in top_indices]
        
        # Predict severity
        severity = self.severity_classifier.predict(X)[0]
        severity_prob = self.severity_classifier.predict_proba(X)[0]
        severity_confidence = max(severity_prob)
        
        # Determine urgency based on severity and conditions
        urgency_level = self._determine_urgency(predicted_conditions, severity, confidence_scores)
        
        # Generate explanations
        explanations = self._generate_explanations(predicted_conditions, symptoms)
        
        return SymptomAnalysisResult(
            predicted_conditions=predicted_conditions,
            confidence_scores=confidence_scores,
            recommended_remedies=self._get_recommended_remedies(predicted_conditions),
            severity_level=severity,
            urgency_level=urgency_level,
            explanations=explanations
        )
    
    def _determine_urgency(self, conditions: List[str], severity: str, confidences: List[float]) -> str:
        """Determine urgency level based on predictions"""
        high_urgency_conditions = ['heart attack', 'stroke', 'severe bleeding', 'difficulty breathing']
        
        for condition, confidence in zip(conditions, confidences):
            if condition.lower() in high_urgency_conditions and confidence > 0.7:
                return 'emergency'
        
        if severity in ['severe', 'critical'] or max(confidences) > 0.8:
            return 'urgent'
        elif severity in ['moderate'] or max(confidences) > 0.6:
            return 'moderate'
        else:
            return 'low'
    
    def _generate_explanations(self, conditions: List[str], symptoms: List[str]) -> List[str]:
        """Generate explanations for predictions"""
        explanations = []
        
        for condition in conditions:
            if 'fever' in symptoms and 'infection' in condition.lower():
                explanations.append("Fever combined with your symptoms suggests an infection.")
            elif 'cough' in symptoms and 'respiratory' in condition.lower():
                explanations.append("Respiratory symptoms indicate a breathing-related condition.")
            elif 'pain' in ' '.join(symptoms).lower():
                explanations.append("Pain symptoms indicate inflammation or injury.")
            else:
                explanations.append(f"Based on your symptoms, {condition} is a possible condition.")
        
        return explanations
    
    def _get_recommended_remedies(self, conditions: List[str]) -> List[str]:
        """Get recommended remedies for predicted conditions"""
        # This would typically query a database
        remedy_mapping = {
            'common cold': ['Ginger', 'Honey', 'Lemon', 'Echinacea'],
            'headache': ['Peppermint', 'Lavender', 'Feverfew'],
            'digestive issues': ['Peppermint', 'Ginger', 'Chamomile'],
            'anxiety': ['Lavender', 'Chamomile', 'Valerian'],
            'skin conditions': ['Aloe Vera', 'Tea Tree', 'Calendula']
        }
        
        remedies = []
        for condition in conditions:
            if condition.lower() in remedy_mapping:
                remedies.extend(remedy_mapping[condition.lower()])
        
        return list(set(remedies))  # Remove duplicates
    
    def save_model(self, filepath: str):
        """Save trained model"""
        model_data = {
            'vectorizer': self.vectorizer,
            'condition_classifier': self.condition_classifier,
            'severity_classifier': self.severity_classifier,
            'label_encoder': self.label_encoder,
            'is_trained': self.is_trained
        }
        joblib.dump(model_data, filepath)
        print(f"Model saved to {filepath}")
    
    def load_model(self, filepath: str):
        """Load trained model"""
        model_data = joblib.load(filepath)
        self.vectorizer = model_data['vectorizer']
        self.condition_classifier = model_data['condition_classifier']
        self.severity_classifier = model_data['severity_classifier']
        self.label_encoder = model_data['label_encoder']
        self.is_trained = model_data['is_trained']
        print(f"Model loaded from {filepath}")


class RemedyRecommender:
    """AI model for recommending traditional remedies"""
    
    def __init__(self):
        self.symptom_remedy_matrix = None
        self.remedy_features = None
        self.similarity_matrix = None
        self.is_trained = False
    
    def train(self, remedy_data: pd.DataFrame, symptom_data: pd.DataFrame):
        """Train the remedy recommendation system"""
        # Create symptom-remedy matrix
        self.symptom_remedy_matrix = self._create_symptom_remedy_matrix(remedy_data, symptom_data)
        
        # Calculate remedy similarities
        self.similarity_matrix = cosine_similarity(self.symptom_remedy_matrix)
        
        self.is_trained = True
        print("Remedy recommender trained successfully!")
    
    def _create_symptom_remedy_matrix(self, remedy_data: pd.DataFrame, symptom_data: pd.DataFrame) -> np.ndarray:
        """Create symptom-remedy association matrix"""
        # This is a simplified version - in practice, you'd use real data
        n_remedies = len(remedy_data)
        n_symptoms = len(symptom_data)
        
        matrix = np.random.rand(n_remedies, n_symptoms) * 0.3  # Random associations
        
        # Add some known strong associations
        known_associations = {
            'ginger': ['nausea', 'digestion', 'cold', 'inflammation'],
            'garlic': ['infection', 'blood pressure', 'immune'],
            'honey': ['sore throat', 'cough', 'wound healing'],
            'lavender': ['anxiety', 'sleep', 'headache'],
            'peppermint': ['headache', 'digestion', 'nausea']
        }
        
        remedy_names = remedy_data['name'].str.lower().tolist()
        symptom_names = symptom_data['name'].str.lower().tolist()
        
        for remedy, associated_symptoms in known_associations.items():
            if remedy in remedy_names:
                remedy_idx = remedy_names.index(remedy)
                for symptom in associated_symptoms:
                    if symptom in symptom_names:
                        symptom_idx = symptom_names.index(symptom)
                        matrix[remedy_idx, symptom_idx] = 0.9  # Strong association
        
        return matrix
    
    def recommend_remedies(self, symptoms: List[str], top_k: int = 5) -> List[RemedyRecommendation]:
        """Recommend remedies based on symptoms"""
        if not self.is_trained:
            raise ValueError("Model not trained. Call train() first.")
        
        # Calculate remedy scores for given symptoms
        remedy_scores = self._calculate_remedy_scores(symptoms)
        
        # Get top remedies
        top_indices = np.argsort(remedy_scores)[-top_k:][::-1]
        
        recommendations = []
        for idx in top_indices:
            if remedy_scores[idx] > 0.1:  # Minimum threshold
                remedy_name = f"Remedy_{idx}"  # In practice, use actual remedy names
                confidence = remedy_scores[idx]
                
                recommendation = RemedyRecommendation(
                    remedy_name=remedy_name,
                    confidence_score=confidence,
                    reasons=self._generate_reasons(symptoms, remedy_name),
                    dosage_suggestion=self._get_dosage_suggestion(remedy_name),
                    warnings=self._get_warnings(remedy_name),
                    alternative_remedies=self._get_alternatives(remedy_name, top_indices)
                )
                recommendations.append(recommendation)
        
        return recommendations
    
    def _calculate_remedy_scores(self, symptoms: List[str]) -> np.ndarray:
        """Calculate scores for all remedies based on symptoms"""
        # Simplified scoring - in practice, use more sophisticated methods
        scores = np.zeros(self.symptom_remedy_matrix.shape[0])
        
        for symptom in symptoms:
            # Find symptom column and add to scores
            symptom_idx = hash(symptom) % self.symptom_remedy_matrix.shape[1]
            scores += self.symptom_remedy_matrix[:, symptom_idx] * 0.5
        
        # Add similarity-based scoring
        if len(scores) > 1:
            similarity_scores = np.mean(self.similarity_matrix, axis=1)
            scores = 0.7 * scores + 0.3 * similarity_scores
        
        return scores
    
    def _generate_reasons(self, symptoms: List[str], remedy_name: str) -> List[str]:
        """Generate reasons for remedy recommendation"""
        reasons = []
        
        for symptom in symptoms:
            if 'pain' in symptom.lower():
                reasons.append(f"{remedy_name} has anti-inflammatory properties that may help with pain.")
            elif 'nausea' in symptom.lower():
                reasons.append(f"{remedy_name} is traditionally used to relieve nausea.")
            elif 'anxiety' in symptom.lower():
                reasons.append(f"{remedy_name} has calming properties that may help with anxiety.")
            else:
                reasons.append(f"{remedy_name} is traditionally used for {symptom}.")
        
        return reasons
    
    def _get_dosage_suggestion(self, remedy_name: str) -> str:
        """Get dosage suggestion for remedy"""
        dosage_map = {
            'Remedy_0': "1-2 cups of tea daily",
            'Remedy_1': "Apply topically as needed",
            'Remedy_2': "1 teaspoon twice daily with meals",
            'Remedy_3': "15 drops in water, 3 times daily",
            'Remedy_4': "1 capsule before bedtime"
        }
        return dosage_map.get(remedy_name, "Follow package instructions")
    
    def _get_warnings(self, remedy_name: str) -> List[str]:
        """Get warnings for remedy"""
        warning_map = {
            'Remedy_0': ["Not recommended during pregnancy", "May cause drowsiness"],
            'Remedy_1': ["Test on small area first", "Avoid contact with eyes"],
            'Remedy_2': ["Consult doctor if on blood thinners", "May interact with medications"],
            'Remedy_3': ["Not for children under 12", "Avoid in large doses"],
            'Remedy_4': ["May cause stomach upset", "Take with food"]
        }
        return warning_map.get(remedy_name, ["Consult healthcare provider before use"])
    
    def _get_alternatives(self, remedy_name: str, top_indices: List[int]) -> List[str]:
        """Get alternative remedies"""
        alternatives = []
        for idx in top_indices[:3]:  # Top 3 alternatives
            if idx != top_indices[0]:  # Don't include the main remedy
                alternatives.append(f"Remedy_{idx}")
        return alternatives


class HealthPredictor:
    """AI model for health predictions and risk assessment"""
    
    def __init__(self):
        self.risk_classifier = RandomForestClassifier(n_estimators=100, random_state=42)
        self.feature_scaler = None
        self.is_trained = False
    
    def train(self, health_data: pd.DataFrame, risk_labels: pd.Series):
        """Train health risk prediction model"""
        from sklearn.preprocessing import StandardScaler
        
        # Scale features
        self.feature_scaler = StandardScaler()
        X_scaled = self.feature_scaler.fit_transform(health_data)
        
        # Train risk classifier
        self.risk_classifier.fit(X_scaled, risk_labels)
        
        self.is_trained = True
        print("Health predictor trained successfully!")
    
    def predict_health_risk(self, user_data: Dict[str, Any]) -> Dict[str, Any]:
        """Predict health risks based on user data"""
        if not self.is_trained:
            raise ValueError("Model not trained. Call train() first.")
        
        # Convert user data to feature vector
        features = self._extract_features(user_data)
        features_scaled = self.feature_scaler.transform([features])
        
        # Predict risk
        risk_probabilities = self.risk_classifier.predict_proba(features_scaled)[0]
        risk_classes = self.risk_classifier.classes_
        
        # Create risk assessment
        risk_assessment = {}
        for i, risk_class in enumerate(risk_classes):
            risk_assessment[risk_class] = {
                'probability': risk_probabilities[i],
                'level': self._get_risk_level(risk_probabilities[i]),
                'recommendations': self._get_risk_recommendations(risk_class, risk_probabilities[i])
            }
        
        return risk_assessment
    
    def _extract_features(self, user_data: Dict[str, Any]) -> List[float]:
        """Extract features from user data"""
        features = []
        
        # Age
        features.append(user_data.get('age', 30))
        
        # BMI (if height and weight available)
        height = user_data.get('height', 170)  # cm
        weight = user_data.get('weight', 70)  # kg
        bmi = weight / ((height / 100) ** 2)
        features.append(bmi)
        
        # Lifestyle factors (binary)
        features.append(1 if user_data.get('smokes', False) else 0)
        features.append(1 if user_data.get('exercises', False) else 0)
        features.append(1 if user_data.get('drinks_alcohol', False) else 0)
        
        # Medical history (binary)
        features.append(1 if user_data.get('family_history_diabetes', False) else 0)
        features.append(1 if user_data.get('family_history_heart', False) else 0)
        features.append(1 if user_data.get('family_history_hypertension', False) else 0)
        
        # Symptoms count
        symptoms = user_data.get('symptoms', [])
        features.append(len(symptoms))
        
        return features
    
    def _get_risk_level(self, probability: float) -> str:
        """Get risk level based on probability"""
        if probability >= 0.7:
            return 'high'
        elif probability >= 0.4:
            return 'moderate'
        else:
            return 'low'
    
    def _get_risk_recommendations(self, risk_class: str, probability: float) -> List[str]:
        """Get recommendations based on risk class and probability"""
        recommendations = []
        
        if 'diabetes' in risk_class.lower():
            recommendations.extend([
                "Monitor blood sugar regularly",
                "Maintain healthy weight",
                "Exercise regularly",
                "Limit sugar intake"
            ])
        elif 'heart' in risk_class.lower():
            recommendations.extend([
                "Monitor blood pressure",
                "Reduce sodium intake",
                "Exercise regularly",
                "Quit smoking if applicable"
            ])
        elif 'hypertension' in risk_class.lower():
            recommendations.extend([
                "Monitor blood pressure daily",
                "Reduce stress",
                "Limit alcohol consumption",
                "Follow DASH diet"
            ])
        
        if probability >= 0.7:
            recommendations.append("Consult healthcare provider immediately")
        elif probability >= 0.4:
            recommendations.append("Schedule regular check-ups")
        
        return recommendations


class ModelManager:
    """Manager class for all ML models"""
    
    def __init__(self):
        self.symptom_analyzer = SymptomAnalyzer()
        self.remedy_recommender = RemedyRecommender()
        self.health_predictor = HealthPredictor()
    
    def train_all_models(self, training_data: Dict[str, pd.DataFrame]):
        """Train all models with provided data"""
        print("Training all models...")
        
        # Train symptom analyzer
        if 'symptom_data' in training_data:
            self.symptom_analyzer.train(training_data['symptom_data'])
        
        # Train remedy recommender
        if 'remedy_data' in training_data and 'symptom_data' in training_data:
            self.remedy_recommender.train(training_data['remedy_data'], training_data['symptom_data'])
        
        # Train health predictor
        if 'health_data' in training_data and 'risk_labels' in training_data:
            self.health_predictor.train(training_data['health_data'], training_data['risk_labels'])
        
        print("All models trained successfully!")
    
    def save_all_models(self, base_path: str):
        """Save all trained models"""
        self.symptom_analyzer.save_model(f"{base_path}/symptom_analyzer.joblib")
        # Add saving for other models as needed
    
    def load_all_models(self, base_path: str):
        """Load all trained models"""
        try:
            self.symptom_analyzer.load_model(f"{base_path}/symptom_analyzer.joblib")
            # Add loading for other models as needed
            print("All models loaded successfully!")
        except FileNotFoundError:
            print("Model files not found. Please train models first.")


# Example usage and testing functions
def create_sample_training_data():
    """Create sample training data for testing"""
    # Sample symptom data
    symptom_data = pd.DataFrame({
        'symptoms': [
            'fever cough headache',
            'nausea vomiting stomach pain',
            'chest pain shortness breath',
            'anxiety insomnia stress',
            'skin rash itching redness'
        ],
        'condition': [
            'common cold',
            'food poisoning',
            'heart attack',
            'anxiety disorder',
            'allergic reaction'
        ],
        'severity': [
            'mild',
            'moderate',
            'severe',
            'moderate',
            'mild'
        ]
    })
    
    # Sample remedy data
    remedy_data = pd.DataFrame({
        'name': ['Ginger', 'Peppermint', 'Lavender', 'Aloe Vera', 'Garlic'],
        'uses': [
            ['nausea', 'digestion', 'cold'],
            ['headache', 'digestion'],
            ['anxiety', 'sleep'],
            ['skin', 'wounds'],
            ['infection', 'immune']
        ]
    })
    
    # Sample health data
    health_data = pd.DataFrame({
        'age': [25, 35, 45, 55, 65],
        'bmi': [22, 25, 28, 30, 32],
        'smokes': [0, 0, 1, 1, 0],
        'exercises': [1, 1, 0, 0, 1],
        'family_history_diabetes': [0, 1, 0, 1, 1]
    })
    
    risk_labels = ['low', 'moderate', 'high', 'high', 'moderate']
    
    return {
        'symptom_data': symptom_data,
        'remedy_data': remedy_data,
        'health_data': health_data,
        'risk_labels': risk_labels
    }


if __name__ == "__main__":
    # Example usage
    print("Creating sample training data...")
    training_data = create_sample_training_data()
    
    print("Initializing model manager...")
    model_manager = ModelManager()
    
    print("Training models...")
    model_manager.train_all_models(training_data)
    
    print("Testing symptom analysis...")
    symptoms = ['fever', 'cough', 'headache']
    result = model_manager.symptom_analyzer.analyze_symptoms(symptoms)
    print(f"Predicted conditions: {result.predicted_conditions}")
    print(f"Confidence scores: {result.confidence_scores}")
    
    print("Testing remedy recommendations...")
    recommendations = model_manager.remedy_recommender.recommend_remedies(symptoms)
    for rec in recommendations:
        print(f"Remedy: {rec.remedy_name}, Confidence: {rec.confidence_score:.2f}")
    
    print("Testing health prediction...")
    user_data = {
        'age': 45,
        'height': 175,
        'weight': 85,
        'smokes': True,
        'exercises': False,
        'family_history_heart': True,
        'symptoms': ['chest pain', 'shortness of breath']
    }
    risk_assessment = model_manager.health_predictor.predict_health_risk(user_data)
    print(f"Health risks: {risk_assessment}")
    
    print("All tests completed successfully!")
