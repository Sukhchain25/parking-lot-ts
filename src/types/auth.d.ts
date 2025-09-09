import "express";

declare global {
  namespace Express {
    export interface Request {
      user?: JwtPayload;
    }
  }
}

export interface JwtPayload {
  id: string;
  email: string;
}

export interface BookingInput {
  userId: string;
  slotId: string;
  startTime: Date;
  endTime: Date;
}
