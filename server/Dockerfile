FROM eclipse-temurin:17-jdk-alpine

WORKDIR /app
COPY . .

RUN chmod +x mvnw

# Build jar
RUN ./mvnw clean package -DskipTests

# Run app
CMD ["java", "-jar", "target/demo-0.0.1-SNAPSHOT.jar"]