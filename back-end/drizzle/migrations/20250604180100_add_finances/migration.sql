CREATE TYPE "public"."repeat_type" AS ENUM('none', 'fixed', 'forever');--> statement-breakpoint
CREATE TABLE "finances" (
	"id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "finances_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"uuid" uuid DEFAULT uuidv7() NOT NULL,
	"description" varchar(500) NOT NULL,
	"amount" numeric(14, 2) NOT NULL,
	"due_date" date NOT NULL,
	"repeat_type" "repeat_type" DEFAULT 'none' NOT NULL,
	"repeat_count" integer,
	"total_to_pay" numeric(14, 2) NOT NULL,
	"balance_to_pay" numeric(14, 2) NOT NULL,
	"is_paid" boolean DEFAULT false NOT NULL,
	"paid_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "finances_uuid_unique" UNIQUE("uuid")
);
--> statement-breakpoint
CREATE INDEX "finances_uuid_idx" ON "finances" USING btree ("uuid");--> statement-breakpoint
CREATE INDEX "finances_due_date_idx" ON "finances" USING btree ("due_date");--> statement-breakpoint
CREATE INDEX "finances_deleted_at_idx" ON "finances" USING btree ("deleted_at");
