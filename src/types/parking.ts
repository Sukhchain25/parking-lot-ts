export interface CreateLotInput {
  name: string;
  location: string;
}

export interface UpdateLotInput {
  id: string;
  name?: string;
  location?: string;
}

export interface CreateSlotInput {
  lotId: string;
  size: "SMALL" | "MEDIUM" | "LARGE";
}

export interface UpdateSlotInput {
  id: string;
  size?: "SMALL" | "MEDIUM" | "LARGE";
  status?: "AVAILABLE" | "RESERVED" | "OCCUPIED";
}
