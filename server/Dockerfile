# Use Java 17
FROM eclipse-temurin:17-jdk-alpine

# Copy project files
WORKDIR /app
COPY . .

# Build jar
RUN ./mvnw clean package -DskipTests

# Run app
CMD ["java", "-jar", "target/demo-0.0.1-SNAPSHOT.jar"]