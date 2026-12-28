import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import pickle

# Load dataset
data = pd.read_csv('../dataset/crime_data.csv')

# Features & target
X = data[['latitude', 'longitude', 'crime_type', 'time']]
y = data['risk']

# Show class distribution
print("Class distribution:")
print(y.value_counts())

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# 🔥 IMPORTANT: Balance classes
model = RandomForestClassifier(
    n_estimators=200,
    class_weight='balanced',   # ✅ THIS IS KEY FIX
    random_state=42
)

model.fit(X_train, y_train)

y_pred = model.predict(X_test)
print("Accuracy:", accuracy_score(y_test, y_pred))

# Save model
with open('model.pkl', 'wb') as f:
    pickle.dump(model, f)

print("Model trained and saved successfully!")