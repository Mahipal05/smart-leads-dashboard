import { Schema, Types, model } from "mongoose";

import { leadSourceValues, leadStatusValues, type LeadSource, type LeadStatus } from "../constants/lead";

export interface ILead {
  id: string;
  name: string;
  email: string;
  status: LeadStatus;
  source: LeadSource;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const leadSchema = new Schema<ILead>(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    status: {
      type: String,
      enum: leadStatusValues,
      required: true
    },
    source: {
      type: String,
      enum: leadSourceValues,
      required: true
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

leadSchema.index({ status: 1, source: 1, createdAt: -1 });
leadSchema.index({ name: "text", email: "text" });

export const LeadModel = model<ILead>("Lead", leadSchema);
