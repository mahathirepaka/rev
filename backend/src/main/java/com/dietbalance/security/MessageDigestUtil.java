package com.dietbalance.security;

import java.security.MessageDigest;

public final class MessageDigestUtil {
    private MessageDigestUtil() {
    }

    public static boolean equals(byte[] a, byte[] b) {
        return MessageDigest.isEqual(a, b);
    }
}

