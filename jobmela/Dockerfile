# Build stage - using available Maven image with JDK 21
FROM maven:3.9.6-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# Run stage - using Eclipse Temurin JRE (smaller than JDK)
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Copy the built JAR file
COPY --from=build /app/target/jobmela-0.0.1-SNAPSHOT.jar app.jar

# Create a non-root user (Alpine Linux uses adduser, not useradd)
RUN addgroup -S spring && adduser -S spring -G spring
USER spring

# Expose port
EXPOSE 8080

# Run the application
ENTRYPOINT ["java", "-jar", "/app/app.jar", "--spring.profiles.active=prod"]