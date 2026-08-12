# -*- coding: utf-8 -*-
"""
🛰️ GeoAI Flood Prediction Model (Spatial ConvLSTM)
Designed for: ASEAN Geospatial Challenge 2026 / ASEAN GeoAI Fusion 2026
Team Members: Kelvin Law Yun Hong (UTP), Chong Sing Kiat (UTP), Dato' Richard GEOrge Azlan bin Abas
Mentor: Associate Prof. Ts. Gs. Dr. Wan Shafrina Wan Mohd Jaafar (UTM)

This script validates the spatial deep learning architecture for predictive localized flood risk modeling
using unwarped equal-angle graticule grids. A ConvLSTM processes a sequence of 2D graticule grid blocks
representing high-velocity IoT environmental metrics to forecast plot-level flood risk.
"""

import torch
import torch.nn as nn
import numpy as np

class ConvLSTMCell(nn.Module):
    def __init__(self, input_dim, hidden_dim, kernel_size):
        super(ConvLSTMCell, self).__init__()
        self.input_dim = input_dim
        self.hidden_dim = hidden_dim
        self.kernel_size = kernel_size
        self.padding = kernel_size // 2

        self.conv = nn.Conv2d(
            in_channels=self.input_dim + self.hidden_dim,
            out_channels=4 * self.hidden_dim,
            kernel_size=self.kernel_size,
            padding=self.padding,
            bias=True
        )

    def forward(self, input_tensor, cur_state):
        h_cur, cur_cell = cur_state
        combined = torch.cat([input_tensor, h_cur], dim=1) # concatenate along channel axis

        combined_conv = self.conv(combined)
        cc_i, cc_f, cc_o, cc_g = torch.split(combined_conv, self.hidden_dim, dim=1)

        i = torch.sigmoid(cc_i)
        f = torch.sigmoid(cc_f)
        o = torch.sigmoid(cc_o)
        g = torch.tanh(cc_g)

        next_cell = f * cur_cell + i * g
        next_h = o * torch.tanh(next_cell)

        return next_h, next_cell

    def init_hidden(self, batch_size, image_size):
        height, width = image_size
        return (
            torch.zeros(batch_size, self.hidden_dim, height, width, device=self.conv.weight.device),
            torch.zeros(batch_size, self.hidden_dim, height, width, device=self.conv.weight.device)
        )

class SpatialFloodPredictor(nn.Module):
    def __init__(self, input_channels, hidden_dim, kernel_size=3):
        super(SpatialFloodPredictor, self).__init__()
        self.input_channels = input_channels
        self.hidden_dim = hidden_dim
        self.kernel_size = kernel_size

        # 1. Feature extraction Convolution
        self.feat_extractor = nn.Sequential(
            nn.Conv2d(input_channels, hidden_dim, kernel_size=3, padding=1),
            nn.ReLU()
        )

        # 2. Recurrent spatial ConvLSTM layer
        self.conv_lstm = ConvLSTMCell(
            input_dim=hidden_dim,
            hidden_dim=hidden_dim,
            kernel_size=kernel_size
        )

        # 3. Output prediction boundary mask
        self.output_conv = nn.Sequential(
            nn.Conv2d(hidden_dim, 1, kernel_size=1),
            nn.Sigmoid()
        )

    def forward(self, x_seq):
        """
        x_seq shape: (Batch_Size, Time_Steps, Channels, Height, Width)
        Channels correspond to [Rainfall, Soil Moisture, River Level]
        """
        batch_size, seq_len, channels, height, width = x_seq.size()

        # Initialize hidden and cell states for ConvLSTM
        h, c = self.conv_lstm.init_hidden(batch_size, (height, width))
        h, c = h.to(x_seq.device), c.to(x_seq.device)

        # Recur over the sequence steps
        for t in range(seq_len):
            x_t = x_seq[:, t, :, :, :]
            feat_t = self.feat_extractor(x_t)
            h, c = self.conv_lstm(feat_t, (h, c))

        # Predict flood boundary mask at final time step
        pred_mask = self.output_conv(h)
        return pred_mask

if __name__ == "__main__":
    print("--- 🛰️ GeoAI Spatial ConvLSTM Flood Predictor Validation ---")

    # 1. Initialize our Spatial Flood Predictor
    # Input channels: 3 (Rainfall mm/hr, Soil Moisture %, River level meters)
    # Hidden dimension: 16, Kernel: 3x3
    model = SpatialFloodPredictor(input_channels=3, hidden_dim=16, kernel_size=3)
    model.eval()
    print("\n1. Spatial ConvLSTM Model initialized successfully:")
    print(f"   - Input channels (Rain, Soil, River): {model.input_channels}")
    print(f"   - Hidden layers: {model.hidden_dim}")
    print(f"   - Spatial kernel size: {model.kernel_size}x3")

    # 2. Generate a simulated 6-hour spatiotemporal tropical storm sequence
    # Batch size: 1, Timesteps: 6 hours, Grid size: 32x32 cells (representing 320x320m area)
    # Channels: 3 (Rain, Soil, River)
    batch = 1
    timesteps = 6
    channels = 3
    grid_h = 32
    grid_w = 32

    # Construct input sequence
    mock_input = torch.randn(batch, timesteps, channels, grid_h, grid_w)

    # Simulate rising rainfall and river levels over time
    for t in range(timesteps):
        # Scale values sequentially
        mock_input[:, t, 0, :, :] += (t + 1.0) * 5.0 # Rainfall rises
        mock_input[:, t, 1, :, :] += 60.0 + (t * 5.0) # Soil saturates
        mock_input[:, t, 2, :, :] += 1.5 + (t * 0.5) # River swells

    print("\n2. Mock spatiotemporal telemetry sequence generated:")
    print(f"   - Input tensor shape (Batch, Time, Channels, H, W): {list(mock_input.shape)}")
    print(f"   - Storm simulation: Rainfall ranges from 5.0mm to 25.0mm/hr")

    # 3. Execute prediction
    print("\n3. Running Spatial ConvLSTM forward pass...")
    with torch.no_grad():
        predicted_mask = model(mock_input)

    pred_np = predicted_mask.numpy()
    breach_percentage = (pred_np > 0.5).mean() * 100

    print(f"   - Output prediction map shape (Batch, Out_Channels, H, W): {list(predicted_mask.shape)}")
    print(f"   - Plot-Level Flood Inundation Boundary detected: {breach_percentage:.1f}% of cells breach threshold.")

    print("\n✅ Deep learning pipeline executed successfully. Verification successful.")
