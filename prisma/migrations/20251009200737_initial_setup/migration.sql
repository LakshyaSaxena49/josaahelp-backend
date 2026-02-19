-- CreateEnum
CREATE TYPE "RequiredType" AS ENUM ('PERCENTILE', 'RANK');

-- CreateEnum
CREATE TYPE "RankType" AS ENUM ('CRL', 'Category');

-- CreateTable
CREATE TABLE "academic_program" (
    "id" SERIAL NOT NULL,
    "stream" VARCHAR(200) NOT NULL,
    "duration" INTEGER NOT NULL,
    "single_dual" VARCHAR(200) NOT NULL,
    "second_stream" VARCHAR(200) NOT NULL,
    "alt_name" VARCHAR(200) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "academic_program_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "admin" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(200) NOT NULL,
    "email" VARCHAR(200) NOT NULL,
    "password" VARCHAR(200) NOT NULL,

    CONSTRAINT "admin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "blogs" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(500) NOT NULL,
    "image" VARCHAR(500),
    "description" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "should_in_news" BOOLEAN NOT NULL DEFAULT false,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "blogs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "college_trends" (
    "id" SERIAL NOT NULL,
    "Institute" VARCHAR(255),
    "AcademicProgramName" VARCHAR(255),
    "Quota" VARCHAR(100),
    "SeatType" VARCHAR(60),
    "Gender" VARCHAR(60),
    "exam_name" VARCHAR(200) NOT NULL DEFAULT 'MAINS',
    "2017_R1_OR" INTEGER,
    "2017_R1_CR" INTEGER,
    "2017_R2_OR" INTEGER,
    "2017_R2_CR" INTEGER,
    "2017_R3_OR" INTEGER,
    "2017_R3_CR" INTEGER,
    "2017_R4_OR" INTEGER,
    "2017_R4_CR" INTEGER,
    "2017_R5_OR" INTEGER,
    "2017_R5_CR" INTEGER,
    "2017_R6_OR" INTEGER,
    "2017_R6_CR" INTEGER,
    "2017_R7_OR" INTEGER,
    "2017_R7_CR" INTEGER,
    "2018_R1_OR" INTEGER,
    "2018_R1_CR" INTEGER,
    "2018_R2_OR" INTEGER,
    "2018_R2_CR" INTEGER,
    "2018_R3_OR" INTEGER,
    "2018_R3_CR" INTEGER,
    "2018_R4_OR" INTEGER,
    "2018_R4_CR" INTEGER,
    "2018_R5_OR" INTEGER,
    "2018_R5_CR" INTEGER,
    "2018_R6_OR" INTEGER,
    "2018_R6_CR" INTEGER,
    "2018_R7_OR" INTEGER,
    "2018_R7_CR" INTEGER,
    "2019_R1_OR" INTEGER,
    "2019_R1_CR" INTEGER,
    "2019_R2_OR" INTEGER,
    "2019_R2_CR" INTEGER,
    "2019_R3_OR" INTEGER,
    "2019_R3_CR" INTEGER,
    "2019_R4_OR" INTEGER,
    "2019_R4_CR" INTEGER,
    "2019_R5_OR" INTEGER,
    "2019_R5_CR" INTEGER,
    "2019_R6_OR" INTEGER,
    "2019_R6_CR" INTEGER,
    "2019_R7_OR" INTEGER,
    "2019_R7_CR" INTEGER,
    "2020_R1_OR" INTEGER,
    "2020_R1_CR" INTEGER,
    "2020_R2_OR" INTEGER,
    "2020_R2_CR" INTEGER,
    "2020_R3_OR" INTEGER,
    "2020_R3_CR" INTEGER,
    "2020_R4_OR" INTEGER,
    "2020_R4_CR" INTEGER,
    "2020_R5_OR" INTEGER,
    "2020_R5_CR" INTEGER,
    "2020_R6_OR" INTEGER,
    "2020_R6_CR" INTEGER,
    "2021_R1_OR" INTEGER,
    "2021_R1_CR" INTEGER,
    "2021_R2_OR" INTEGER,
    "2021_R2_CR" INTEGER,
    "2021_R3_OR" INTEGER,
    "2021_R3_CR" INTEGER,
    "2021_R4_OR" INTEGER,
    "2021_R4_CR" INTEGER,
    "2021_R5_OR" INTEGER,
    "2021_R5_CR" INTEGER,
    "2021_R6_OR" INTEGER,
    "2021_R6_CR" INTEGER,
    "2022_R1_OR" INTEGER,
    "2022_R1_CR" INTEGER,
    "2022_R2_OR" INTEGER,
    "2022_R2_CR" INTEGER,
    "2022_R3_OR" INTEGER,
    "2022_R3_CR" INTEGER,
    "2022_R4_OR" INTEGER,
    "2022_R4_CR" INTEGER,
    "2022_R5_OR" INTEGER,
    "2022_R5_CR" INTEGER,
    "2022_R6_OR" INTEGER,
    "2022_R6_CR" INTEGER,
    "2022_CSAB1_OR" INTEGER,
    "2022_CSAB1_CR" INTEGER,
    "2022_CSAB2_OR" INTEGER,
    "2022_CSAB2_CR" INTEGER,
    "2023_R1_OR" INTEGER,
    "2023_R1_CR" INTEGER,
    "2023_R2_OR" INTEGER,
    "2023_R2_CR" INTEGER,
    "2023_R3_OR" INTEGER,
    "2023_R3_CR" INTEGER,
    "2023_R4_OR" INTEGER,
    "2023_R4_CR" INTEGER,
    "2023_R5_OR" INTEGER,
    "2023_R5_CR" INTEGER,
    "2023_R6_OR" INTEGER,
    "2023_R6_CR" INTEGER,
    "2023_CSAB1_OR" INTEGER,
    "2023_CSAB1_CR" INTEGER,
    "2023_CSAB2_OR" INTEGER,
    "2023_CSAB2_CR" INTEGER,
    "2024_R1_OR" INTEGER,
    "2024_R1_CR" INTEGER,
    "2024_R2_OR" INTEGER,
    "2024_R2_CR" INTEGER,
    "2024_R3_OR" INTEGER,
    "2024_R3_CR" INTEGER,
    "2024_R4_OR" INTEGER,
    "2024_R4_CR" INTEGER,
    "2024_R5_OR" INTEGER,
    "2024_R5_CR" INTEGER,
    "2024_CSAB1_OR" INTEGER,
    "2024_CSAB1_CR" INTEGER,
    "2024_CSAB2_OR" INTEGER,
    "2024_CSAB2_CR" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "college_trends_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "exams" (
    "id" SERIAL NOT NULL,
    "exam_name" VARCHAR(200) NOT NULL,
    "year" INTEGER NOT NULL,
    "required" "RequiredType" NOT NULL DEFAULT 'PERCENTILE',
    "active" BOOLEAN NOT NULL DEFAULT true,
    "edit_count" INTEGER NOT NULL DEFAULT 2,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "rank_type" "RankType",

    CONSTRAINT "exams_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "feedback" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "feedback" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "feedback_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "forget_password" (
    "id" SERIAL NOT NULL,
    "email" VARCHAR(200) NOT NULL,
    "otp" VARCHAR(6) NOT NULL,
    "is_otp_verified" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expired_at" TIMESTAMP(3),

    CONSTRAINT "forget_password_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gender" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(200) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "gender_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "institute" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(200) NOT NULL,
    "type" VARCHAR(200) NOT NULL,
    "state" VARCHAR(200) NOT NULL,
    "city" VARCHAR(200) NOT NULL,
    "region" VARCHAR(200) NOT NULL,
    "boys_hostal_number" INTEGER NOT NULL,
    "girls_hostal_number" INTEGER NOT NULL,
    "fee" DOUBLE PRECISION NOT NULL,
    "nearest_airport" VARCHAR(200) NOT NULL,
    "nearest_airport_distance" INTEGER NOT NULL,
    "nearest_railway_station" VARCHAR(200) NOT NULL,
    "nearest_railway_station_distance" INTEGER NOT NULL,
    "nearest_bus_station" VARCHAR(200) NOT NULL,
    "nearest_bus_station_distance" INTEGER NOT NULL,
    "nirf_rank" INTEGER NOT NULL,
    "est_year" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "institute_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mock_forms" (
    "id" INTEGER NOT NULL,
    "examId" INTEGER NOT NULL,
    "json_text" TEXT NOT NULL,
    "updated_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "mock_forms_pkey" PRIMARY KEY ("id","examId")
);

-- CreateTable
CREATE TABLE "news" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "link" VARCHAR(500) NOT NULL,
    "tag" VARCHAR(200) NOT NULL,
    "is_active" BOOLEAN NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "news_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "quota" (
    "id" SERIAL NOT NULL,
    "code" VARCHAR(200) NOT NULL,
    "description" VARCHAR(200) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "quota_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rank_table" (
    "id" SERIAL NOT NULL,
    "institute_id" INTEGER NOT NULL,
    "acadmic_program_id" INTEGER NOT NULL,
    "quota_id" INTEGER NOT NULL,
    "seat_type_id" INTEGER NOT NULL,
    "gender_id" INTEGER NOT NULL,
    "year" INTEGER NOT NULL,
    "round" INTEGER NOT NULL,
    "exam_name" VARCHAR(200) NOT NULL,
    "opening_rank" INTEGER NOT NULL,
    "closing_rank" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "rank_table_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "scores" (
    "id" SERIAL NOT NULL,
    "student_id" INTEGER NOT NULL,
    "exam_id" INTEGER NOT NULL,
    "percentile" VARCHAR(200),
    "rank" VARCHAR(200),
    "roll_number" VARCHAR(200),
    "edit_count" INTEGER NOT NULL DEFAULT 1,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "scores_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "seat_type" (
    "id" SERIAL NOT NULL,
    "code" VARCHAR(200) NOT NULL,
    "description" VARCHAR(200) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "seat_type_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "site_access" (
    "id" SERIAL NOT NULL,
    "ip_address" VARCHAR(200) NOT NULL,
    "create_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "site_access_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "students" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(200) NOT NULL,
    "email" VARCHAR(200) NOT NULL,
    "password" VARCHAR(200) NOT NULL,
    "mobile" VARCHAR(20) NOT NULL,
    "city" VARCHAR(200) NOT NULL,
    "state" VARCHAR(200) NOT NULL,
    "gender" VARCHAR(200) NOT NULL,
    "seat_type" INTEGER,
    "is_email_verified" BOOLEAN NOT NULL,
    "is_mobile_verified" BOOLEAN NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "know_from" VARCHAR(200) NOT NULL DEFAULT 'Other',
    "fcm_token" VARCHAR(500),
    "last_login" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "students_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_logs" (
    "id" SERIAL NOT NULL,
    "student_id" INTEGER NOT NULL,
    "ip_address" VARCHAR(200) NOT NULL,
    "activity" VARCHAR(200) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "whatsapp_otps" (
    "id" SERIAL NOT NULL,
    "mobile" VARCHAR(200) NOT NULL,
    "otp" VARCHAR(6) NOT NULL,
    "is_otp_verified" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expired_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "whatsapp_otps_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "academic_program_alt_name_key" ON "academic_program"("alt_name");

-- CreateIndex
CREATE UNIQUE INDEX "admin_email_key" ON "admin"("email");

-- CreateIndex
CREATE UNIQUE INDEX "scores_student_id_exam_id_key" ON "scores"("student_id", "exam_id");

-- CreateIndex
CREATE UNIQUE INDEX "students_email_key" ON "students"("email");

-- AddForeignKey
ALTER TABLE "feedback" ADD CONSTRAINT "feedback_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rank_table" ADD CONSTRAINT "rank_table_institute_id_fkey" FOREIGN KEY ("institute_id") REFERENCES "institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rank_table" ADD CONSTRAINT "rank_table_acadmic_program_id_fkey" FOREIGN KEY ("acadmic_program_id") REFERENCES "academic_program"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rank_table" ADD CONSTRAINT "rank_table_quota_id_fkey" FOREIGN KEY ("quota_id") REFERENCES "quota"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rank_table" ADD CONSTRAINT "rank_table_seat_type_id_fkey" FOREIGN KEY ("seat_type_id") REFERENCES "seat_type"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rank_table" ADD CONSTRAINT "rank_table_gender_id_fkey" FOREIGN KEY ("gender_id") REFERENCES "gender"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "scores" ADD CONSTRAINT "scores_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "scores" ADD CONSTRAINT "scores_exam_id_fkey" FOREIGN KEY ("exam_id") REFERENCES "exams"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "students" ADD CONSTRAINT "students_seat_type_fkey" FOREIGN KEY ("seat_type") REFERENCES "seat_type"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_logs" ADD CONSTRAINT "user_logs_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
