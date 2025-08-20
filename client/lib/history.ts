export interface HistoryItem {
  id: string;
  timestamp: string;
  filename: string;
  fileType: "image" | "video";
  fileSize: number;
  result: {
    isDeepfake: boolean;
    confidence: number;
    details: {
      lipSync: number;
      background: number;
      faceTampering: number;
      metadata: number;
    };
  };
  previewUrl?: string; // Base64 or blob URL for small preview
}

const HISTORY_STORAGE_KEY = "deepguard_analysis_history";
const MAX_HISTORY_ITEMS = 50; // Limit to prevent localStorage bloat

class HistoryManager {
  private history: HistoryItem[] = [];

  constructor() {
    this.loadHistory();
  }

  private loadHistory(): void {
    try {
      const stored = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (stored) {
        this.history = JSON.parse(stored);
      }
    } catch (error) {
      console.error("Failed to load history:", error);
      this.history = [];
    }
  }

  private saveHistory(): void {
    try {
      // Keep only the most recent items
      const trimmedHistory = this.history.slice(0, MAX_HISTORY_ITEMS);
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(trimmedHistory));
      this.history = trimmedHistory;
    } catch (error) {
      console.error("Failed to save history:", error);
    }
  }

  addAnalysis(
    filename: string,
    fileType: "image" | "video",
    fileSize: number,
    result: HistoryItem["result"],
    file?: File,
  ): string {
    const id = `analysis_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const historyItem: HistoryItem = {
      id,
      timestamp: new Date().toISOString(),
      filename,
      fileType,
      fileSize,
      result,
    };

    // Create a small preview for images (not videos to save space)
    if (file && fileType === "image") {
      this.createPreview(file).then((previewUrl) => {
        if (previewUrl) {
          const itemIndex = this.history.findIndex((item) => item.id === id);
          if (itemIndex >= 0) {
            this.history[itemIndex].previewUrl = previewUrl;
            this.saveHistory();
          }
        }
      });
    }

    // Add to the beginning of the array (most recent first)
    this.history.unshift(historyItem);
    this.saveHistory();

    return id;
  }

  private createPreview(file: File): Promise<string | null> {
    return new Promise((resolve) => {
      if (!file.type.startsWith("image/")) {
        resolve(null);
        return;
      }

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();

      img.onload = () => {
        // Create small thumbnail (64x64)
        const size = 64;
        canvas.width = size;
        canvas.height = size;

        // Calculate crop dimensions to maintain aspect ratio
        const aspect = img.width / img.height;
        let cropWidth = img.width;
        let cropHeight = img.height;
        let cropX = 0;
        let cropY = 0;

        if (aspect > 1) {
          // Landscape
          cropWidth = img.height;
          cropX = (img.width - img.height) / 2;
        } else {
          // Portrait
          cropHeight = img.width;
          cropY = (img.height - img.width) / 2;
        }

        ctx?.drawImage(
          img,
          cropX,
          cropY,
          cropWidth,
          cropHeight,
          0,
          0,
          size,
          size,
        );
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };

      img.onerror = () => resolve(null);
      img.src = URL.createObjectURL(file);
    });
  }

  getHistory(): HistoryItem[] {
    return [...this.history];
  }

  getAnalysisById(id: string): HistoryItem | null {
    return this.history.find((item) => item.id === id) || null;
  }

  deleteAnalysis(id: string): void {
    this.history = this.history.filter((item) => item.id !== id);
    this.saveHistory();
  }

  clearHistory(): void {
    this.history = [];
    localStorage.removeItem(HISTORY_STORAGE_KEY);
  }

  getHistoryStats(): { total: number; deepfakes: number; authentic: number } {
    return {
      total: this.history.length,
      deepfakes: this.history.filter((item) => item.result.isDeepfake).length,
      authentic: this.history.filter((item) => !item.result.isDeepfake).length,
    };
  }
}

// Export singleton instance
export const historyManager = new HistoryManager();
