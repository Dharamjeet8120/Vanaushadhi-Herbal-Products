# ============================================================
# Vanaushadhi backend — Railway / Docker deploy
# Stage 1: Maven se JAR banata hai
# Stage 2: sirf Java runtime + JAR (chhota image)
# ============================================================

# ---------- 1) Build ----------
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src

# Pehle sirf pom.xml — dependencies cache ho jaati hain, agla build tez hota hai
COPY pom.xml .
RUN mvn -q -B dependency:go-offline

COPY src ./src
RUN mvn -q -B -DskipTests package

# ---------- 2) Run ----------
FROM eclipse-temurin:21-jre
WORKDIR /app

COPY --from=build /src/target/*.jar /app/app.jar

# GitHub repo ka "uploads" folder (purani product images) image ke andar /app/seed/ mein.
# pom.xml sirf isliye saath hai taaki uploads folder na ho tab bhi build fail na ho.
COPY pom.xml upload[s] /app/seed/

# Images yahan save hongi — Railway par is path par Volume lagana hai (/app/uploads)
ENV APP_UPLOAD_DIR=/app/uploads/products
ENV JAVA_OPTS="-XX:MaxRAMPercentage=75 -XX:+UseSerialGC"

EXPOSE 8080

# Start: purani images volume mein copy (jo pehle se hain unhe overwrite nahi karta), phir app chalao
ENTRYPOINT ["sh", "-c", "mkdir -p \"$APP_UPLOAD_DIR\" && if [ -d /app/seed/products ]; then cp -rn /app/seed/products/. \"$APP_UPLOAD_DIR\"/ || true; fi && exec java $JAVA_OPTS -jar /app/app.jar"]
